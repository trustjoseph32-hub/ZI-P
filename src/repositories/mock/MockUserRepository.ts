import { UserRepository } from '../contracts/UserRepository';
import { UserProfile, User } from '../../domain/user/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockUsers } from '../../data/mock/seedData';
import { storageAdapter } from '../../infrastructure/persistence/storageAdapter';

export class MockUserRepository implements UserRepository {
  async getCurrentUser(): Promise<User | null> {
    await mockDelay();
    return storageAdapter.get<User>('demo_auth_session');
  }

  async getProfile(userId: string): Promise<UserProfile | null> {
    await mockDelay();
    return {
      userId,
      firstName: 'Демо',
      lastName: 'Пользователь',
      addresses: []
    };
  }

  async updateProfile(userId: string, data: Partial<UserProfile>): Promise<UserProfile> {
    await mockDelay();
    return {
      userId,
      firstName: data.firstName || 'Демо',
      lastName: data.lastName || 'Пользователь',
      addresses: data.addresses || []
    };
  }
}
