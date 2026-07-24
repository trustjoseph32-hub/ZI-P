import { User, UserProfile } from '../../domain/user/types';

export interface UserRepository {
  getCurrentUser(): Promise<User | null>;
  getProfile(userId: string): Promise<UserProfile | null>;
  updateProfile(userId: string, data: Partial<UserProfile>): Promise<UserProfile>;
}
