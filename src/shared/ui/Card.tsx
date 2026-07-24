import React from 'react';
import { cn } from '../lib/utils';

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('bg-brand-bg-primary rounded-brand-md border border-brand-border overflow-hidden', className)} {...props} />
  )
);
Card.displayName = 'Card';
