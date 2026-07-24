import React from 'react';
import { Button } from '../Button';
import { RotateCcw } from 'lucide-react';

interface RetryButtonProps {
  onRetry: () => void;
  className?: string;
  label?: string;
}

export const RetryButton: React.FC<RetryButtonProps> = ({ onRetry, className, label = 'Повторить' }) => {
  return (
    <Button onClick={onRetry} variant="outline" className={className}>
      <RotateCcw className="w-4 h-4 mr-2" />
      {label}
    </Button>
  );
};
