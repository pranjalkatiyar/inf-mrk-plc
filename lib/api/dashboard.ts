import { MOCK_DASHBOARDS, type DashboardPayload } from '@/lib/mock-data';
import { apiRequest, hasExternalApiBaseUrl, mockApiResponse } from './client';

export const dashboardApi = {
  getDashboard(role: 'creator' | 'brand') {
    if (hasExternalApiBaseUrl) {
      return apiRequest<DashboardPayload>(`/api/dashboard?role=${role}`, {
        method: 'GET',
        cache: 'no-store',
      });
    }

    return mockApiResponse<DashboardPayload>(MOCK_DASHBOARDS[role], undefined, 120);
  },
};
