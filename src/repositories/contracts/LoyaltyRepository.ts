import { LoyaltyAccount, LoyaltyLevel, LoyaltyTransaction } from '../../domain/loyalty/types';

export interface LoyaltyOffer {
  id: string;
  title: string;
  description: string;
  expiresAt: string;
}

export interface LoyaltyRepository {
  getAccount(userId: string): Promise<LoyaltyAccount | null>;
  getLevels(): Promise<LoyaltyLevel[]>;
  getTransactions(userId: string): Promise<LoyaltyTransaction[]>;
  getOffers(userId: string): Promise<LoyaltyOffer[]>;
}
