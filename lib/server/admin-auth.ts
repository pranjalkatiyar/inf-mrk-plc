import crypto from 'crypto';

interface StoredAdminCredential {
  email: string;
  salt: string;
  hashHex: string;
  claimedAt: string;
}

interface AdminSessionPayload {
  email: string;
  role: 'admin';
  jti: string;
  exp: number;
}

interface GlobalAdminStore {
  sessionSecret: string;
  claimedCredential: StoredAdminCredential | null;
  revokedTokens: Set<string>;
}

const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const SCRYPT_KEY_LENGTH = 64;

function getStore(): GlobalAdminStore {
  const g = globalThis as typeof globalThis & { __collabsAdminStore?: GlobalAdminStore };
  if (!g.__collabsAdminStore) {
    g.__collabsAdminStore = {
      sessionSecret:
        process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex'),
      claimedCredential: null,
      revokedTokens: new Set<string>(),
    };
  }
  return g.__collabsAdminStore;
}

function getEnvPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? '';
}

function getEnvEmail(): string {
  return (process.env.ADMIN_EMAIL?.trim() || 'admin@collabs.app').toLowerCase();
}

function safeEqualText(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPassword(password: string, salt?: string): { salt: string; hashHex: string } {
  const finalSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, finalSalt, SCRYPT_KEY_LENGTH);
  return { salt: finalSalt, hashHex: derived.toString('hex') };
}

function verifyPasswordHash(password: string, cred: StoredAdminCredential): boolean {
  const derived = crypto.scryptSync(password, cred.salt, SCRYPT_KEY_LENGTH);
  const expected = Buffer.from(cred.hashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function getAdminAuthMode(): { mode: 'setup' | 'login'; configuredViaEnv: boolean } {
  const envPassword = getEnvPassword();
  if (envPassword.length > 0) {
    return { mode: 'login', configuredViaEnv: true };
  }
  const store = getStore();
  if (store.claimedCredential) {
    return { mode: 'login', configuredViaEnv: false };
  }
  return { mode: 'setup', configuredViaEnv: false };
}

export function claimInitialAdminCredential(
  emailRaw: string,
  passwordRaw: string
): { ok: true; email: string } | { ok: false; status: number; error: string } {
  const envPassword = getEnvPassword();
  const store = getStore();

  if (envPassword.length > 0) {
    return {
      ok: false,
      status: 403,
      error: 'Admin credentials are already configured by the server environment.',
    };
  }

  if (store.claimedCredential) {
    return {
      ok: false,
      status: 409,
      error: 'Admin access has already been configured. Please sign in instead.',
    };
  }

  const email = emailRaw.trim().toLowerCase();
  const password = passwordRaw;

  if (!email || !email.includes('@')) {
    return { ok: false, status: 400, error: 'Please enter a valid admin email address.' };
  }
  if (password.length < 8) {
    return { ok: false, status: 400, error: 'Admin password must be at least 8 characters.' };
  }

  const { salt, hashHex } = hashPassword(password);
  store.claimedCredential = {
    email,
    salt,
    hashHex,
    claimedAt: new Date().toISOString(),
  };

  return { ok: true, email };
}

export function verifyAdminLogin(
  emailRaw: string,
  passwordRaw: string
): { ok: true; email: string } | { ok: false; status: number; error: string } {
  const email = emailRaw.trim().toLowerCase();
  const password = passwordRaw;

  if (!email || !password) {
    return { ok: false, status: 400, error: 'Email and password are required.' };
  }

  const envPassword = getEnvPassword();
  if (envPassword.length > 0) {
    const envEmail = getEnvEmail();
    const emailMatches = safeEqualText(email, envEmail);
    const passwordMatches = safeEqualText(password, envPassword);
    if (!emailMatches || !passwordMatches) {
      return { ok: false, status: 401, error: 'Invalid admin credentials.' };
    }
    return { ok: true, email: envEmail };
  }

  const store = getStore();
  const cred = store.claimedCredential;
  if (!cred) {
    return {
      ok: false,
      status: 409,
      error: 'No admin account has been configured yet. Complete first-run setup.',
    };
  }

  const emailMatches = safeEqualText(email, cred.email);
  const passwordMatches = verifyPasswordHash(password, cred);
  if (!emailMatches || !passwordMatches) {
    return { ok: false, status: 401, error: 'Invalid admin credentials.' };
  }

  return { ok: true, email: cred.email };
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

export function createAdminSessionToken(email: string): { token: string; expiresAt: number } {
  const store = getStore();
  const exp = Date.now() + SESSION_TTL_MS;
  const payload: AdminSessionPayload = {
    email,
    role: 'admin',
    jti: crypto.randomUUID(),
    exp,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64, store.sessionSecret);
  return { token: `${payloadB64}.${sig}`, expiresAt: exp };
}

export function verifyAdminSessionToken(token: string | null): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const store = getStore();
  const expectedSig = signPayload(payloadB64, store.sessionSecret);

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as AdminSessionPayload;
    if (
      !parsed ||
      parsed.role !== 'admin' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp <= Date.now()) return null;
    if (store.revokedTokens.has(parsed.jti)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function revokeAdminSessionToken(token: string | null): void {
  const parsed = verifyAdminSessionToken(token);
  if (!parsed) return;
  getStore().revokedTokens.add(parsed.jti);
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const [scheme, value] = authHeader.trim().split(/\s+/);
  if (!scheme || scheme.toLowerCase() !== 'bearer' || !value) return null;
  return value;
}
