import { UserRole, RoleStatus } from '../user/types';

export interface DemoSession {
  userId: string;
  roles: UserRole[];
  activeRole: UserRole;
  roleStatuses: Record<UserRole, RoleStatus>;
  createdAt: string;
  isDemoData: true;
}
