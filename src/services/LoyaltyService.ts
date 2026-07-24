import { LoyaltyRepository, LoyaltyOffer } from '../repositories/contracts/LoyaltyRepository';
import { LoyaltyLevel, LoyaltyAccount, LoyaltyTransaction } from '../domain/loyalty/types';

export class LoyaltyService {
  constructor(private loyaltyRepo: LoyaltyRepository) {}
  async getAccount(userId: string): Promise<LoyaltyAccount | null> { return this.loyaltyRepo.getAccount(userId); }
  async getLevels(): Promise<LoyaltyLevel[]> { return this.loyaltyRepo.getLevels(); }
  async getTransactions(userId: string): Promise<LoyaltyTransaction[]> { return this.loyaltyRepo.getTransactions(userId); }
  async getOffers(userId: string): Promise<LoyaltyOffer[]> { return this.loyaltyRepo.getOffers(userId); }
}
