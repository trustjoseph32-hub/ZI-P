import { AuthRepository } from '../repositories/contracts/AuthRepository';
import { UserRole } from '../domain/user/types';
import { DemoSession } from '../domain/auth/types';

export class AuthService {
  constructor(private authRepo: AuthRepository) {}

  async login(userId: string): Promise<DemoSession> {
    return this.authRepo.loginAs(userId);
  }

  async logout(): Promise<void> {
    return this.authRepo.logout();
  }

  async checkSession(): Promise<DemoSession | null> {
    return this.authRepo.getSession();
  }

  async switchRole(role: UserRole): Promise<DemoSession> {
    return this.authRepo.switchRole(role);
  }
}
