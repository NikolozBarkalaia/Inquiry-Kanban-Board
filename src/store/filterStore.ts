// src/store/filterStore.ts
import { create } from "zustand";

interface FilterState {
  clientName: string;
  minValue: number;
  dateRange: [Date | undefined, Date | undefined];
  setDateRange: (range: [Date | undefined, Date | undefined]) => void;
  setClientName: (name: string) => void;
  setMinValue: (val: number) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  clientName: "",
  minValue: 0,
  dateRange: [undefined, undefined],
  setDateRange: (range) => set({ dateRange: range }),
  setClientName: (clientName) => set({ clientName }),
  setMinValue: (minValue) => set({ minValue }),
  resetFilters: () =>
    set({ clientName: "", minValue: 0, dateRange: [undefined, undefined] }),
}));
