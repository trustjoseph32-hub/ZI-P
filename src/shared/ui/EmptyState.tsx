import React from 'react';
import { cn } from '../lib/utils';

export const EmptyState = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { title: string; description?: string }>(
  ({ className, title, description, children, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col items-center justify-center p-12 text-center rounded-brand-md border border-brand-border border-dashed', className)} {...props}>
      <h3 className="text-h4 mb-2">{title}</h3>
      {description && <p className="text-body text-brand-text-secondary mb-6 max-w-md">{description}</p>}
      {children}
    </div>
  )
);
EmptyState.displayName = 'EmptyState';
