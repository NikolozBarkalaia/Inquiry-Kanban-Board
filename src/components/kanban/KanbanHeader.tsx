'use client';

import { Inquiry } from '@/types/inquiry';

interface Props {
  title: string;
  inquiries: Inquiry[];
}

export const KanbanHeader = ({ title, inquiries }: Props) => {
  const count = inquiries.length;

  const totalValue = inquiries.reduce(
    (sum, inq) => sum + inq.potentialValue,
    0
  );

  return (
    <div className="flex items-center justify-between border-b pb-2">
      <h3 className="text-sm font-semibold text-gray-400">{title}</h3>

      <div className="text-xs text-gray-600">
        {count} · CHF {totalValue.toLocaleString()}
      </div>
    </div>
  );
};
