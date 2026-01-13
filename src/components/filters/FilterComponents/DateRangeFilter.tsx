'use client';

import * as React from 'react';
import { Label } from '@/components/ui/label';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { useFilterStore } from '@/store/filterStore';
import { useEffect, useState } from 'react';

const { RangePicker } = DatePicker;

type RangeValue = [Dayjs | null, Dayjs | null] | null;

export const DateRangeFilter = () => {
  const dateRange = useFilterStore((s) => s.dateRange);
  const setDateRange = useFilterStore((s) => s.setDateRange);

  const [range, setRange] = useState<RangeValue>([
    dateRange[0] ? dayjs(dateRange[0]) : null,
    dateRange[1] ? dayjs(dateRange[1]) : null,
  ]);

  /**
   *  Sync store → UI
   */
  useEffect(() => {
    setRange([
      dateRange[0] ? dayjs(dateRange[0]) : null,
      dateRange[1] ? dayjs(dateRange[1]) : null,
    ]);
  }, [dateRange]);

  /**
   *  Live filter (fires immediately after selection)
   */
  const handleChange = (
    dates: RangeValue,
    _dateStrings: [string, string]
  ) => {
    setRange(dates);

    setDateRange([
      dates?.[0]?.toDate(),
      dates?.[1]?.toDate(),
    ]);
  };

  return (
    <div className="space-y-2 rounded-lg border bg-white p-4 shadow-sm">
      <Label className="text-sm font-medium text-gray-700">
        Date Range
      </Label>

      <RangePicker
        value={range}
        onChange={handleChange}
        format="MMM DD, YYYY"
        className="w-full"
        allowClear
        placeholder={['Start date', 'End date']}
      />
    </div>
  );
};
