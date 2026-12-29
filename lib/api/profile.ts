import {
  MOCK_PROFILE_PORTFOLIOS,
  type ProfilePortfolioData,
} from '@/lib/mock-data';
import { apiRequest, hasExternalApiBaseUrl, mockApiResponse } from './client';

export const profileApi = {
  getProfile(role: 'creator' | 'brand') {
    if (hasExternalApiBaseUrl) {
      return apiRequest<ProfilePortfolioData>(`/api/profile?role=${role}`, {
        method: 'GET',
        cache: 'no-store',
      });
    }

    return mockApiResponse<ProfilePortfolioData>(
      MOCK_PROFILE_PORTFOLIOS[role],
      undefined,
      100
    );
  },
};
