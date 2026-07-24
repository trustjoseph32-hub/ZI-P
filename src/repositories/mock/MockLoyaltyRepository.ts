import { LoyaltyRepository, LoyaltyOffer } from '../contracts/LoyaltyRepository';
import { LoyaltyLevel, LoyaltyAccount, LoyaltyTransaction } from '../../domain/loyalty/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockLoyaltyLevels, mockLoyaltyAccounts, mockLoyaltyTransactions } from '../../data/mock/seedData';

export class MockLoyaltyRepository implements LoyaltyRepository {
  async getAccount(userId: string): Promise<LoyaltyAccount | null> {
    await mockDelay();
    return mockLoyaltyAccounts[userId] || null;
  }
  async getLevels(): Promise<LoyaltyLevel[]> {
    await mockDelay();
    return [...mockLoyaltyLevels];
  }
  async getTransactions(userId: string): Promise<LoyaltyTransaction[]> {
    await mockDelay();
    return mockLoyaltyTransactions.filter(t => t.userId === userId);
  }
  async getOffers(userId: string): Promise<LoyaltyOffer[]> {
    await mockDelay();
    return [{ id: 'off-1', title: 'Двойные баллы', description: 'За покупку экопродуктов.', expiresAt: new Date().toISOString() }];
  }
}
