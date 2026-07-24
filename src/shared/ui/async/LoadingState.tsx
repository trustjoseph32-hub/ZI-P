import React from 'react';

export const LoadingState = () => (
  <div className="flex justify-center items-center p-8 text-brand-text-secondary">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold"></div>
    <span className="ml-3">Загрузка...</span>
  </div>
);
