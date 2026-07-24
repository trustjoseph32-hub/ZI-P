import React from 'react';
import { AppError } from './types';
import { RetryButton } from './RetryButton';

interface ErrorStateProps {
  error: AppError;
  onRetry?: () => void;
}

export const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
  <div className="bg-red-50 border border-red-200 text-red-800 p-6 rounded-lg text-center">
    <h3 className="font-bold mb-2">Произошла ошибка</h3>
    <p className="mb-4 text-sm">{error.message || 'Неизвестная ошибка'}</p>
    {onRetry && <RetryButton onRetry={onRetry} label="Повторить" />}
  </div>
);
