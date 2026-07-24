import React from 'react';
import { cn } from '../lib/utils';

export const Section = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <section ref={ref} className={cn('section-padding', className)} {...props} />
  )
);
Section.displayName = 'Section';
