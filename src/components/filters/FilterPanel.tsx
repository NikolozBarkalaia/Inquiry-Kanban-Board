'use client';

import { ClientSearch } from './FilterComponents/ClientSearch';
import { MinValueFilter } from './FilterComponents/MinValueFilter';
import { DateRangeFilter } from './FilterComponents/DateRangeFilter';
import { ActiveFiltersBadge } from './FilterComponents/ActiveFiltersBadge';
import { Button } from '../../components/ui/button';
import { useFilterStore } from '@/store/filterStore';

export const FilterPanel = () => {
  const resetFilters = useFilterStore((s) => s.resetFilters);

  return (
    <div className="flex p-4 justify-between bg-white rounded-lg shadow space-y-4 border border-gray-300">
      {/* Client Name Search */}
      <ClientSearch />

      {/* Minimum Value Slider */}
      <MinValueFilter />

      {/* Date Range Picker */}
      <DateRangeFilter />

      {/* Footer: Clear + Active Count */}
      <div className="flex justify-between items-center">
        <Button variant="ghost" size="sm" className='mr-2' onClick={resetFilters}>
          Clear all
        </Button>
        <ActiveFiltersBadge />
      </div>
    </div>
  );
};
