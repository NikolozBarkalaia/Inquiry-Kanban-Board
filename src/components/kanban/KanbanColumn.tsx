'use client';

import { Droppable } from '@hello-pangea/dnd';
import { Inquiry, InquiryPhase } from '@/types/inquiry';
import { KanbanCard } from './KanbanCard';
import { KanbanHeader } from './KanbanHeader';

interface Props {
  phase: {
    id: InquiryPhase;
    title: string;
  };
  inquiries: Inquiry[];
}

export const KanbanColumn = ({ phase, inquiries }: Props) => {
  return (
    <Droppable droppableId={phase.id}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`rounded-lg border border-gray-300 p-4 w-[300px] bg-white shadow-md transition-colors ${
            snapshot.isDraggingOver ? 'bg-blue-50' : 'bg-gray-50'
          }`}
        >
          <KanbanHeader title={phase.title} inquiries={inquiries} />

          <div className="mt-3 space-y-3">
            {inquiries.map((inq, index) => (
              <KanbanCard
                key={inq.id}
                inquiry={inq}
                index={index}
              />
            ))}
            {provided.placeholder}
          </div>
        </div>
      )}
    </Droppable>
  );
};
