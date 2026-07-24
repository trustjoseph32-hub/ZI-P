export type UserRole = 'customer' | 'ambassador' | 'expert' | 'admin';

export type RoleStatus = 'not_requested' | 'pending' | 'approved' | 'rejected' | 'suspended';

export interface Address {
  id: string;
  country: string;
  city: string;
  street: string;
  postalCode: string;
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: UserRole; // Maybe deprecated in favor of multiple roles, but let's keep it for compatibility if needed. Wait, in demo session we have roles: UserRole[], activeRole: UserRole, roleStatuses... let's add them to User or DemoSession.
  roles: UserRole[];
  activeRole: UserRole;
  roleStatuses: Record<UserRole, RoleStatus>;
  createdAt: string;
}

export interface UserProfile {
  userId: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  addresses: Address[];
}
