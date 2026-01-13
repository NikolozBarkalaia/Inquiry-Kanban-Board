'use client';

import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { FilterPanel } from "@/components/filters/FilterPanel";
import { useEffect } from "react";
import { useFilterStore } from "@/store/filterStore";
import { useInquiriesStore } from "@/store/inquiryStore";
import { useRouter, useSearchParams } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { clientName, minValue, dateRange } = useFilterStore();
  const { fetchInquiries, isLoading } = useInquiriesStore();

  // 1. Load filters from URL on mount
  useEffect(() => {
    const name = searchParams?.get("clientName") || "";
    const min = Number(searchParams?.get("minValue")) || 0;
    const start = searchParams?.get("startDate");
    const end = searchParams?.get("endDate");

    useFilterStore.getState().setClientName(name);
    useFilterStore.getState().setMinValue(min);
    useFilterStore
      .getState()
      .setDateRange([
        start ? new Date(start) : undefined,
        end ? new Date(end) : undefined,
      ]);
  }, []);

  // 2. Sync URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (clientName) params.set("clientName", clientName);
    if (minValue) params.set("minValue", String(minValue));
    if (dateRange[0]) params.set("startDate", dateRange[0].toISOString());
    if (dateRange[1]) params.set("endDate", dateRange[1].toISOString());

    router.replace(`?${params.toString()}`);
  }, [clientName, minValue, dateRange]);

  // 3. Fetch inquiries when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (clientName) params.set("clientName", clientName);
    if (minValue) params.set("minValue", String(minValue));
    if (dateRange[0]) params.set("startDate", dateRange[0].toISOString());
    if (dateRange[1]) params.set("endDate", dateRange[1].toISOString());

    fetchInquiries(`?${params.toString()}`);
  }, [clientName, minValue, dateRange]);

  return (
    <div className="flex flex-col gap-6 p-4 min-h-screen">
      {/* FilterPanel ყოველთვის გამოჩნდება */}
      <div className="w-full">
        <FilterPanel />
      </div>

      {/* KanbanBoard + loader */}
      <div className="flex-1 relative min-h-[600px]">
        <KanbanBoard />
      </div>
    </div>
  );
}
