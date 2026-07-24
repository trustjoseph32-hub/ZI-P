import React from 'react';
import { cn } from '../lib/utils';

export const PageTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h1 ref={ref} className={cn('text-h1 mb-6 text-brand-text-primary', className)} {...props} />
  )
);
PageTitle.displayName = 'PageTitle';
