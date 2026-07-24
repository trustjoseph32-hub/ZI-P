import { AuthRepository } from '../contracts/AuthRepository';
import { UserRole } from '../../domain/user/types';
import { DemoSession } from '../../domain/auth/types';
import { storageAdapter } from '../../infrastructure/persistence/storageAdapter';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockUsers } from '../../data/mock/seedData';
import { MockApiError } from '../../infrastructure/errors/MockApiError';

const SESSION_KEY = 'demo_auth_session';

export class MockAuthRepository implements AuthRepository {
  async loginAs(userId: string): Promise<DemoSession> {
    await mockDelay();
    
    // Find user by ID in the values of mockUsers
    const user = Object.values(mockUsers).find(u => u.id === userId);
    if (!user) {
      throw new MockApiError('User not found', 404);
    }
    
    const session: DemoSession = {
      userId: user.id,
      roles: user.roles,
      activeRole: user.activeRole,
      roleStatuses: user.roleStatuses,
      createdAt: new Date().toISOString(),
      isDemoData: true
    };

    storageAdapter.set(SESSION_KEY, session);
    return session;
  }

  async logout(): Promise<void> {
    await mockDelay(300);
    storageAdapter.remove(SESSION_KEY);
  }

  async getSession(): Promise<DemoSession | null> {
    await mockDelay(200);
    return storageAdapter.get<DemoSession>(SESSION_KEY);
  }

  async switchRole(role: UserRole): Promise<DemoSession> {
    await mockDelay();
    const session = storageAdapter.get<DemoSession>(SESSION_KEY);
    if (!session) {
      throw new MockApiError('No active session', 401);
    }
    
    if (!session.roles.includes(role)) {
      throw new MockApiError('Role not assigned', 403);
    }
    
    const status = session.roleStatuses[role];
    if (status !== 'approved') {
      throw new MockApiError(`Role is ${status}`, 403);
    }
    
    session.activeRole = role;
    storageAdapter.set(SESSION_KEY, session);
    return session;
  }
}
