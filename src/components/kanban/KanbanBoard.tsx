'use client';

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { useEffect, useMemo } from "react";
import { useInquiriesStore } from "@/store/inquiryStore";
import { useFilterStore } from "@/store/filterStore";
import { KANBAN_PHASES } from "@/lib/constants";
import { KanbanColumn } from "./KanbanColumn";
import { InquiryPhase } from "@/types/inquiry";
import { Loader } from "@/components/ui/Loader"; // შენი არსებული Loader
import React from "react";

export const KanbanBoard = () => {
  const inquiries = useInquiriesStore((s) => s.inquiries);
  const moveInquiry = useInquiriesStore((s) => s.moveInquiryOptimistic);
  const fetchInquiries = useInquiriesStore((s) => s.fetchInquiries);
  const isLoading = useInquiriesStore((s) => s.isLoading);

  const { clientName, minValue, dateRange } = useFilterStore();

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      if (
        clientName &&
        !inq.clientName.toLowerCase().includes(clientName.toLowerCase())
      ) return false;

      if (minValue && inq.potentialValue < minValue) return false;

      if (dateRange[0] && dateRange[1]) {
        const eventTime = new Date(inq.eventDate).getTime();
        const from = dateRange[0].getTime();
        const to = dateRange[1].getTime();

        if (eventTime < from || eventTime > to) return false;
      }

      return true;
    });
  }, [inquiries, clientName, minValue, dateRange]);

  const onDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    const newPhase = destination.droppableId as InquiryPhase;
    moveInquiry(draggableId, newPhase);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-full min-h-[750px] gap-6 overflow-x-auto px-4 py-6 relative">
        {/* Loader მხოლოდ KanbanBoard content-ის ზემოთ */}
        {isLoading && inquiries.length === 0 && (
          <div className="absolute inset-0 flex justify-center items-center bg-white/70 z-10">
            <Loader className="animate-spin w-12 h-12 text-blue-500" />
          </div>
        )}

        {KANBAN_PHASES.map((phase) => (
          <KanbanColumn
            key={phase.id}
            phase={phase}
            inquiries={filteredInquiries.filter(
              (inq) => inq.phase === phase.id
            )}
          />
        ))}
      </div>
    </DragDropContext>
  );
};
