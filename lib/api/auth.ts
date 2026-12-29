import type { JoinedUserProfile, SyncedChannelMetrics } from '@/lib/collabs-data';
import {
  buildMockBrandOnboardingResult,
  buildMockCreatorHandlesResult,
  buildMockRegistrationResult,
  buildMockSignInProfile,
  buildMockSyncedChannel,
  buildMockVerificationStatus,
  type VerificationChecklistItem,
  type VerificationStatusPayload,
} from '@/lib/mock-data';
import {
  brandOnboardingSchema,
  creatorHandlesSchema,
  forgotPasswordSchema,
  registerSchema,
  resendVerificationSchema,
  resetPasswordSchema,
  signInSchema,
  syncSocialChannelSchema,
  verifyEmailSchema,
  type BrandOnboardingInput,
  type CreatorHandlesInput,
  type ForgotPasswordInput,
  type RegisterBrandInput,
  type RegisterCreatorInput,
  type ResetPasswordInput,
  type SignInInput,
  type SyncSocialChannelInput,
  type VerifyEmailInput,
} from '@/lib/validation/auth';
import {
  ApiClientError,
  apiRequest,
  hasExternalApiBaseUrl,
  mockApiResponse,
} from './client';

export type { VerificationChecklistItem, VerificationStatusPayload };

export const authApi = {
  async signIn(payload: SignInInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ profile: JoinedUserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    const parsed = signInSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        'Please check your sign-in details.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      { profile: buildMockSignInProfile(parsed.data) },
      'Signed in successfully.'
    );
  },

  async register(payload: RegisterCreatorInput | RegisterBrandInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{
        profile: JoinedUserProfile;
        verificationRequired: boolean;
        nextRoute: string;
      }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    const parsed = registerSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        'Please review the highlighted fields and try again.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    const result = buildMockRegistrationResult(parsed.data);
    return mockApiResponse(
      {
        profile: result.profile,
        verificationRequired: result.verificationRequired,
        nextRoute: result.nextRoute,
      },
      result.message
    );
  },

  async verifyEmail(payload: VerifyEmailInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ verified: boolean; email: string; verifiedAt: string }>(
        '/api/auth/verify-email',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
    }

    const parsed = verifyEmailSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Invalid verification code.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      {
        verified: true,
        email: parsed.data.email,
        verifiedAt: new Date().toISOString(),
      },
      'Email address verified.'
    );
  },

  async resendVerificationCode(email: string) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ sent: boolean; expiresInSeconds: number }>(
        '/api/auth/verify-email',
        {
          method: 'PUT',
          body: JSON.stringify({ email }),
        }
      );
    }

    const parsed = resendVerificationSchema.safeParse({ email });
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Valid email required.',
        400
      );
    }

    return mockApiResponse(
      { sent: true, expiresInSeconds: 600 },
      `A new 6-digit verification code was sent to ${parsed.data.email}.`
    );
  },

  async requestPasswordReset(payload: ForgotPasswordInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ sent: boolean; resetTokenPreview: string }>(
        '/api/auth/reset-password',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
    }

    const parsed = forgotPasswordSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Enter a valid email address.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      { sent: true, resetTokenPreview: `rst_${Date.now().toString(36)}` },
      `Password reset link sent to ${parsed.data.email}.`
    );
  },

  async confirmPasswordReset(payload: ResetPasswordInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ updated: boolean }>('/api/auth/reset-password', {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    }

    const parsed = resetPasswordSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Please check your new password.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      { updated: true },
      'Password updated successfully. You can now sign in.'
    );
  },
};

export const onboardingApi = {
  async saveCreatorHandles(payload: CreatorHandlesInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{
        name: string;
        niche: string;
        igHandle: string;
        ytHandle: string;
        nextRoute: string;
      }>('/api/onboarding/creator', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    const parsed = creatorHandlesSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Please review your creator handles.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      buildMockCreatorHandlesResult(parsed.data),
      'Creator handles saved.'
    );
  },

  async syncSocialChannel(payload: SyncSocialChannelInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ channel: SyncedChannelMetrics }>(
        '/api/onboarding/creator/sync',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
    }

    const parsed = syncSocialChannelSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        parsed.error.issues[0]?.message ?? 'Invalid channel details.',
        400
      );
    }

    const channel = buildMockSyncedChannel(parsed.data);
    return mockApiResponse(
      { channel },
      `${channel.platform === 'youtube' ? 'YouTube' : channel.platform === 'tiktok' ? 'TikTok' : 'Instagram'} synced for @${channel.handle}.`,
      360
    );
  },

  async submitBrandOnboarding(payload: BrandOnboardingInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{
        caseId: string;
        verificationStatus: 'in_review';
        companyName: string;
        websiteUrl: string;
        industry: string;
        monthlyBudget: string;
        ein: string;
        bio: string;
        nextRoute: string;
      }>('/api/onboarding/brand', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    const parsed = brandOnboardingSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiClientError(
        'Please review the highlighted company fields.',
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    return mockApiResponse(
      buildMockBrandOnboardingResult(parsed.data),
      'Brand profile submitted for business verification.'
    );
  },

  async getVerificationStatus(params: {
    role: 'creator' | 'brand';
    status?: 'in_review' | 'approved';
    email?: string;
    handle?: string;
    caseId?: string;
  }) {
    if (hasExternalApiBaseUrl) {
      const query = new URLSearchParams();
      query.set('role', params.role);
      if (params.status) query.set('status', params.status);
      if (params.email) query.set('email', params.email);
      if (params.handle) query.set('handle', params.handle);
      if (params.caseId) query.set('caseId', params.caseId);
      return apiRequest<VerificationStatusPayload>(
        `/api/onboarding/status?${query.toString()}`,
        { method: 'GET', cache: 'no-store' }
      );
    }

    return mockApiResponse(buildMockVerificationStatus(params), undefined, 140);
  },
};
