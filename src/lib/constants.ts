import { InquiryPhase } from '@/types/inquiry';

export const KANBAN_PHASES: {
  id: InquiryPhase;
  title: string;
}[] = [
  { id: 'new', title: 'New' },
  { id: 'sent_to_hotels', title: 'Sent to Hotels' },
  { id: 'offers_received', title: 'Offers Received' },
  { id: 'completed', title: 'Completed' },
];
