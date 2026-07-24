import { UserRepository } from '../repositories/contracts/UserRepository';
import { UserProfile } from '../domain/user/types';

export class UserService {
  constructor(private userRepo: UserRepository) {}

  async getProfile(userId: string): Promise<UserProfile | null> {
    return this.userRepo.getProfile(userId);
  }
}
