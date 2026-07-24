import React from 'react';
import { cn } from '../../lib/utils';

export const FormError = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    if (!children) return null;
    return (
      <p ref={ref} className={cn('text-sm font-medium text-red-600', className)} {...props}>
        {children}
      </p>
    );
  }
);
FormError.displayName = 'FormError';
