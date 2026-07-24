import React from 'react';
import { cn } from '../lib/utils';

export const Container = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('container-brand', className)} {...props} />
  )
);
Container.displayName = 'Container';
