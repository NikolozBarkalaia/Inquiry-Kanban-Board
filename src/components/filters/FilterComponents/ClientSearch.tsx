'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFilterStore } from '@/store/filterStore';
import { debounce } from '@/lib/debounce';
import { ChangeEvent, useRef } from 'react';

export const ClientSearch = () => {
  const clientName = useFilterStore((s) => s.clientName);
  const setClientName = useFilterStore((s) => s.setClientName);

  const debouncedSet = useRef(
    debounce((val: string) => {
      setClientName(val);
    }, 500)
  ).current;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    debouncedSet(e.target.value);
  };

  return (
    <div className="space-y-2 p-4 bg-white rounded-lg shadow-md border border-gray-300">
      <Label className="text-lg font-semibold text-gray-700">
        Client Name
      </Label>
      <Input
        placeholder="Search client"
        defaultValue={clientName}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};
