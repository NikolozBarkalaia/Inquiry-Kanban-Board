'use client';

import * as React from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useFilterStore } from '@/store/filterStore';
import { debounce } from '@/lib/debounce';
import { useEffect, useRef, useState } from 'react';

export const MinValueFilter = () => {
  const minValue = useFilterStore((s) => s.minValue);
  const setMinValue = useFilterStore((s) => s.setMinValue);

  // Instant state, რათა UI არ ჭედავდეს
  const [instantValue, setInstantValue] = useState(minValue);

  // Debounced setter zustand-ში
  const debouncedSet = useRef(
    debounce((val: number) => setMinValue(val), 500)
  ).current;

  const handleChange = (val: number[]) => {
    const v = val[0];
    setInstantValue(v);      // Slider UI-სთან სინქრონიზაცია
    debouncedSet(v);         // Live filtering delayed
  };

  // zustand state ცვლილებაზე instantValue-ს სინქრონიზაცია
  useEffect(() => {
    setInstantValue(minValue);
  }, [minValue]);

  return (
    <div className="space-y-2 p-4 bg-white rounded-lg shadow-md border border-gray-300">
      <Label className="text-lg font-semibold text-gray-700">
        Minimum Value (CHF)
      </Label>
      <Slider
        className="mt-4 w-full h-2 bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        min={0}
        max={100000}
        step={1000}
        value={[instantValue]}       // instant value UI-სთვის
        onValueChange={handleChange} // debounced filtering
      />
      <div className="text-sm text-gray-500 mt-2">
        CHF {instantValue.toLocaleString()}
      </div>
    </div>
  );
};
