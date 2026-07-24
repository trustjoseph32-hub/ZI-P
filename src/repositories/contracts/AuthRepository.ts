import { UserRole } from '../../domain/user/types';
import { DemoSession } from '../../domain/auth/types';

export interface AuthRepository {
  loginAs(userId: string): Promise<DemoSession>;
  logout(): Promise<void>;
  getSession(): Promise<DemoSession | null>;
  switchRole(role: UserRole): Promise<DemoSession>;
}
