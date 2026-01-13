'use client';

import { useFilterStore } from '@/store/filterStore';

export const ActiveFiltersBadge = () => {
  const { clientName, minValue, dateRange } = useFilterStore();
  const count = [
    clientName ? 1 : 0,
    minValue > 0 ? 1 : 0,
    dateRange[0] || dateRange[1] ? 1 : 0,
  ].reduce((acc, v) => acc + v, 0);

  return (
    <div className="text-sm text-gray-500 p-2 bg-white rounded-lg shadow-md border border-gray-300">
      {count} active filter{count !== 1 ? 's' : ''}
    </div>
  );
};
