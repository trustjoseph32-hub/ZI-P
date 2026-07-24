import React from 'react';
import { cn } from '../lib/utils';

export const SectionTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h2 ref={ref} className={cn('text-h2 mb-8 text-brand-text-primary', className)} {...props} />
  )
);
SectionTitle.displayName = 'SectionTitle';
