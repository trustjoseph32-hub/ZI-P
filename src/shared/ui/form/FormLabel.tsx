import React from 'react';
import { cn } from '../../lib/utils';

export const FormLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label ref={ref} className={cn('text-sm font-medium leading-none text-brand-text-primary peer-disabled:cursor-not-allowed peer-disabled:opacity-70', className)} {...props} />
  )
);
FormLabel.displayName = 'FormLabel';
