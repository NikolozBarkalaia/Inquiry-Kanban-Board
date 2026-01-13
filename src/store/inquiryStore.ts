import { create } from 'zustand';
import { Inquiry, InquiryPhase } from '@/types/inquiry';

interface InquiryState {
  inquiries: Inquiry[];
  isLoading: boolean;
  error: string | null;

  fetchInquiries: (params?: string) => Promise<void>;
  moveInquiryOptimistic: (id: string, phase: InquiryPhase) => Promise<void>;
}

export const useInquiriesStore = create<InquiryState>((set, get) => ({
  inquiries: [],
  isLoading: false,
  error: null,

  // 🔹 GET /api/inquiries
  fetchInquiries: async (params = '') => {
    try {
      set({ isLoading: true, error: null });

      const res = await fetch(`/api/inquiries${params}`);
      const data: Inquiry[] = await res.json();

      set({ inquiries: data, isLoading: false });
    } catch {
      set({ error: 'Failed to load inquiries', isLoading: false });
    }
  },

  // 🔹 PATCH with optimistic update
  moveInquiryOptimistic: async (id, phase) => {
    const previous = get().inquiries;

    // 1️⃣ Optimistic UI update
    set({
      inquiries: previous.map((inq) =>
        inq.id === id
          ? { ...inq, phase, updatedAt: new Date().toISOString() }
          : inq
      ),
    });

    try {
      //  API call
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phase }),
      });

      if (!res.ok) throw new Error();
    } catch {
      // Rollback
      set({ inquiries: previous, error: 'Failed to update inquiry' });
    }
  },
}));
