"use client";

import { Draggable } from "@hello-pangea/dnd";
import { Inquiry } from "@/types/inquiry";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InquiryDetailModal } from "../inquiry/InquiryDetailModal";
import { useRelativeTimeLive } from "../../hooks/useRelativeTimeLive";

interface Props {
  inquiry: Inquiry;
  index: number;
}

export const KanbanCard = ({ inquiry, index }: Props) => {
  const [open, setOpen] = useState(false);

  const isHighValue = inquiry.potentialValue > 50000;

  const createdAgo = useRelativeTimeLive(inquiry.createdAt);
  const updatedAgo = useRelativeTimeLive(inquiry.updatedAt);

  return (
    <Draggable draggableId={inquiry.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`rounded-md border p-3 shadow-sm transition cursor-grab flex flex-col
            ${isHighValue ? 'border-red-400' : 'border-gray-200'}
            ${snapshot.isDragging ? 'bg-white ring-1 ring-blue-400' : ''}
          `}
        >
          <h4 className="font-medium text-gray-400">{inquiry.clientName}</h4>

          <div className="mt-1 text-sm text-gray-600">
            Guests: {inquiry.guestCount}
          </div>

          <div className="mt-1 text-sm font-semibold text-gray-400">
            CHF: {inquiry.potentialValue.toLocaleString()}
          </div>

          <div className="mt-1 text-sm font-semibold text-gray-400">
            Event: {inquiry.eventDate}
          </div>

          <div className="mt-1 text-xs text-gray-500">
            Created {createdAgo} • Updated {updatedAgo}
          </div>

          <Button className="mt-4" size="sm" onClick={() => setOpen(true)}>
            Details
          </Button>

          <InquiryDetailModal
            inquiry={inquiry}
            open={open}
            onClose={() => setOpen(false)}
          />
        </div>
      )}
    </Draggable>
  );
};
