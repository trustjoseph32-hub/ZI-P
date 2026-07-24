import React from 'react';
import { cn } from '../lib/utils';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({ className }: { className?: string }) => (
  <div className={cn('flex items-center justify-center p-12 text-brand-gold', className)}>
    <Loader2 className="h-8 w-8 animate-spin" />
  </div>
);
