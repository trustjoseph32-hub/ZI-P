import React, { useEffect } from 'react';
import { AppRouter } from './router';
import { ErrorBoundary } from '../shared/ui/async/ErrorBoundary';
import { Toaster } from 'sonner';
import { useAuthStore } from './store/authStore';

export const App = () => {
  const { initSession } = useAuthStore();

  useEffect(() => {
    initSession();
  }, [initSession]);

  return (
    <ErrorBoundary>
      <AppRouter />
      <Toaster position="bottom-right" />
    </ErrorBoundary>
  );
};
