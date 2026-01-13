'use client';

import { InquiryPhase } from '@/types/inquiry';
import { KANBAN_PHASES } from '@/lib/constants';

interface Props {
  value: InquiryPhase;
  onChange: (phase: InquiryPhase) => void;
}

export const PhaseSelect = ({ value, onChange }: Props) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as InquiryPhase)}
      className="w-full rounded-md border border-gray-300 p-2 text-sm"
    >
      {KANBAN_PHASES.map((phase) => (
        <option key={phase.id} value={phase.id}>
          {phase.title}
        </option>
      ))}
    </select>
  );
};
