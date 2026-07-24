import React from 'react';
import { cn } from '../lib/utils';

export const ErrorState = ({ className, error, retry }: { className?: string; error: string; retry?: () => void }) => (
  <div className={cn('flex flex-col items-center justify-center p-12 text-center rounded-brand-md bg-red-50 text-red-800', className)}>
    <p className="mb-4">{error}</p>
    {retry && (
      <button onClick={retry} className="underline font-medium">Попробовать снова</button>
    )}
  </div>
);
