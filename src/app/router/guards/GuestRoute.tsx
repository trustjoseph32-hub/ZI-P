import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const GuestRoute = ({ children }: { children: ReactNode }) => {
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);
  
  if (isLoading) return <div>Loading...</div>;

  if (session) {
    return <Navigate to="/account" replace />;
  }
  return <>{children}</>;
};
