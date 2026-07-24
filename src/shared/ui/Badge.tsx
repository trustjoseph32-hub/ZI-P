import React from 'react';
import { cn } from '../lib/utils';

export const Badge = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span ref={ref} className={cn('inline-flex items-center px-2.5 py-0.5 rounded-brand-full text-caption font-medium bg-brand-gold text-white', className)} {...props} />
  )
);
Badge.displayName = 'Badge';
