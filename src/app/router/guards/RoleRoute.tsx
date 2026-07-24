import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { UserRole } from '../../../domain/user/types';

interface RoleRouteProps {
  children: ReactNode;
  requiredRole?: UserRole;
  allowedRoles?: UserRole[];
}

export const RoleRoute = ({ children, requiredRole, allowedRoles }: RoleRouteProps) => {
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) return <div>Loading...</div>;

  if (!session) {
    return <Navigate to="/auth/login" replace />;
  }

  let hasAccess = false;
  let reason = '';

  if (requiredRole) {
    if (session.activeRole !== requiredRole) {
      reason = 'wrong_active_role';
    } else if (session.roleStatuses[requiredRole] !== 'approved') {
      reason = session.roleStatuses[requiredRole] as string;
    } else {
      hasAccess = true;
    }
  } else if (allowedRoles) {
    if (!allowedRoles.includes(session.activeRole)) {
      reason = 'wrong_active_role';
    } else if (session.roleStatuses[session.activeRole] !== 'approved') {
      reason = session.roleStatuses[session.activeRole] as string;
    } else {
      hasAccess = true;
    }
  } else {
    hasAccess = true;
  }

  if (!hasAccess) {
    return <Navigate to="/account/access-denied" state={{ reason, requiredRole }} replace />;
  }

  return <>{children}</>;
};
