import {
  MOCK_HELP_SUPPORT,
  type HelpSupportPayload,
  type SupportTicketItem,
} from '@/lib/mock-data';
import { apiRequest, hasExternalApiBaseUrl, mockApiResponse } from './client';

export interface CreateSupportTicketInput {
  topic: string;
  dealId?: string;
  subject: string;
  message: string;
}

export const helpApi = {
  getHelpCenter() {
    if (hasExternalApiBaseUrl) {
      return apiRequest<HelpSupportPayload>('/api/help', {
        method: 'GET',
        cache: 'no-store',
      });
    }

    return mockApiResponse<HelpSupportPayload>(MOCK_HELP_SUPPORT, undefined, 100);
  },

  submitTicket(input: CreateSupportTicketInput) {
    if (hasExternalApiBaseUrl) {
      return apiRequest<{ ticket: SupportTicketItem }>('/api/help/tickets', {
        method: 'POST',
        body: JSON.stringify(input),
      });
    }

    const idNum = Math.floor(4100 + Math.random() * 800);
    const ticket: SupportTicketItem = {
      id: `tkt-${idNum}`,
      code: `TKT-${idNum}`,
      subject: input.subject.trim(),
      topic: input.topic,
      updatedLabel: 'Just now',
      status: 'open',
      statusLabel: 'Open',
      dealId: input.dealId?.trim() || undefined,
    };

    return mockApiResponse(
      { ticket },
      'Ticket created and added to your support queue.',
      160
    );
  },
};
