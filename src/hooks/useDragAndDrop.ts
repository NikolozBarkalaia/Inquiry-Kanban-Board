import {
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
} from '@dnd-kit/core';
import { InquiryPhase } from '@/types/inquiry';

type MoveInquiryFn = (id: string, phase: InquiryPhase) => void;

export const useDragAndDrop = (moveInquiry: MoveInquiryFn) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const inquiryId = active.id as string;
    const newPhase = over.id as InquiryPhase;

    if (!newPhase) return;

    moveInquiry(inquiryId, newPhase);
  };

  return { sensors, handleDragEnd };
};
