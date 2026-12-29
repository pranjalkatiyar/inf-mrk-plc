import { MOCK_NOTIFICATIONS_BY_ROLE, type NotificationItem } from '@/lib/mock-data';
import { apiRequest, hasExternalApiBaseUrl, mockApiResponse } from './client';

export const notificationsApi = {
  getNotifications(role: 'creator' | 'brand' = 'creator') {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ notifications: NotificationItem[] }>(
        `/api/notifications?role=${encodeURIComponent(role)}`,
        {
          method: 'GET',
          cache: 'no-store',
        }
      );
    }

    return mockApiResponse<{ notifications: NotificationItem[] }>(
      { notifications: MOCK_NOTIFICATIONS_BY_ROLE[role] },
      undefined,
      100
    );
  },
};
