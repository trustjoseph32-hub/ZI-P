import React from 'react';
import { cn } from '../lib/utils';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = 'ghost', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-brand-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-focus focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none p-2';
    const variants = {
      primary: 'bg-brand-gold text-white hover:bg-brand-gold-hover',
      secondary: 'bg-brand-green text-white hover:bg-brand-green-hover',
      outline: 'border border-brand-border text-brand-text-primary hover:bg-brand-hover',
      ghost: 'hover:bg-brand-hover text-brand-text-primary',
    };
    return (
      <button ref={ref} className={cn(baseStyles, variants[variant], className)} {...props} />
    );
  }
);
IconButton.displayName = 'IconButton';
