import { z } from 'zod';

export const NICHES = [
  'Skincare & Beauty',
  'Tech & Desk Setup',
  'Fitness & Wellness',
  'Food & Lifestyle',
  'Audio & Tech',
  'Home & Design',
  'Travel & Lifestyle',
] as const;

export const BRAND_INDUSTRIES = [
  'Beauty & Skincare',
  'Fashion & Apparel',
  'Consumer Tech',
  'Health & Wellness',
  'Food & Beverage',
] as const;

export const BRAND_BUDGET_TIERS = [
  '$1,000 – $5,000 / mo',
  '$5,000 – $15,000 / mo',
  '$15,000 – $50,000 / mo',
  '$50,000+ / mo',
] as const;

export const SOCIAL_PLATFORM_OPTIONS = ['TikTok', 'Instagram', 'YouTube'] as const;

export const signInSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  rememberMe: z.boolean().optional(),
});

export const registerCreatorSchema = z.object({
  role: z.literal('creator'),
  name: z.string().trim().min(2, 'Enter your full name.'),
  handle: z
    .string()
    .trim()
    .min(2, 'Enter your creator handle.')
    .transform((v) => (v.startsWith('@') ? v : `@${v}`)),
  email: z.string().trim().email('Enter a valid email address.'),
  niche: z.string().min(1, 'Select your primary niche.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  connectedSocials: z.array(z.string()).default([]),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: 'Accept the Terms of Service and Privacy Policy to continue.',
  }),
});

export const registerBrandSchema = z.object({
  role: z.literal('brand'),
  name: z.string().trim().min(2, 'Enter your brand or company name.'),
  website: z
    .string()
    .trim()
    .min(3, 'Enter your company website.')
    .refine(
      (v) => v.includes('.'),
      'Enter a valid domain (e.g. solsticeskincare.com).'
    ),
  email: z.string().trim().email('Enter a valid work email address.'),
  category: z.string().min(1, 'Select a category.'),
  budget: z.string().min(1, 'Select a monthly budget.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: 'Accept the Terms of Service and Privacy Policy to continue.',
  }),
});

export const registerSchema = z.discriminatedUnion('role', [
  registerCreatorSchema,
  registerBrandSchema,
]);

export const verifyEmailSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Enter all 6 digits of your verification code.'),
});

export const resendVerificationSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
});

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().email().optional().or(z.literal('')),
    token: z.string().optional(),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(8, 'Confirm your new password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export const creatorHandlesSchema = z.object({
  name: z.string().trim().min(2, 'Enter your creator name.'),
  niche: z.string().min(1, 'Select your primary niche.'),
  igHandle: z
    .string()
    .trim()
    .min(2, 'Enter your Instagram handle.')
    .transform((v) => v.replace(/^@+/, '')),
  ytHandle: z
    .string()
    .trim()
    .optional()
    .default('')
    .transform((v) => (v ? v.replace(/^@+/, '') : '')),
});

export const syncSocialChannelSchema = z.object({
  platform: z.enum(['instagram', 'youtube', 'tiktok']),
  handle: z
    .string()
    .trim()
    .min(1, 'Handle is required.')
    .transform((v) => v.replace(/^@+/, '')),
});

export const brandOnboardingSchema = z.object({
  companyName: z.string().trim().min(2, 'Enter your company name.'),
  websiteUrl: z
    .string()
    .trim()
    .min(3, 'Enter your website URL.')
    .refine((v) => {
      try {
        const normalized = v.startsWith('http') ? v : `https://${v}`;
        return Boolean(new URL(normalized).hostname.includes('.'));
      } catch {
        return false;
      }
    }, 'Enter a valid website URL.'),
  industry: z.string().min(1, 'Select your primary industry.'),
  monthlyBudget: z.string().min(1, 'Select a monthly creator budget.'),
  ein: z.string().trim().min(4, 'Enter your business EIN or registration ID.'),
  bio: z
    .string()
    .trim()
    .min(15, 'Share a short brand overview (at least 15 characters).')
    .max(500, 'Keep your overview under 500 characters.'),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type RegisterCreatorInput = z.infer<typeof registerCreatorSchema>;
export type RegisterBrandInput = z.infer<typeof registerBrandSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type CreatorHandlesInput = z.infer<typeof creatorHandlesSchema>;
export type BrandOnboardingInput = z.infer<typeof brandOnboardingSchema>;
export type SyncSocialChannelInput = z.infer<typeof syncSocialChannelSchema>;

/** Score password strength from 0 to 4 for UI strength meters. */
export function getPasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
} {
  if (!password) return { score: 0, label: 'Enter password' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;
  const clamped = Math.min(4, Math.max(1, score)) as 1 | 2 | 3 | 4;
  const labels: Record<1 | 2 | 3 | 4, string> = {
    1: 'Weak',
    2: 'Fair',
    3: 'Strong',
    4: 'Very strong',
  };
  return { score: clamped, label: labels[clamped] };
}
