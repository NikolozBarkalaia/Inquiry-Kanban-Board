'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

export const Loader = ({ size = 'md', className, text }: LoaderProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-4',
    lg: 'h-8 w-8 border-4',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-t-blue-500 border-b-gray-200 border-l-gray-200 border-r-gray-200',
          sizeClasses[size]
        )}
      />
      {text && <span className="mt-2 text-gray-600 text-sm">{text}</span>}
    </div>
  );
};
