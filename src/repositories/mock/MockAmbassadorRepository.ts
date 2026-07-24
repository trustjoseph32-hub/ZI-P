import { AmbassadorRepository } from '../contracts/AmbassadorRepository';
import { AmbassadorProfile, ReferralLink, PromoCode, CommissionTransaction, ReferralSale, PayoutRequest } from '../../domain/ambassador/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockAmbassadorProfile, mockReferralLinks, mockPromoCodes, mockCommissionTransactions } from '../../data/mock/seedData';

export class MockAmbassadorRepository implements AmbassadorRepository {
  async getProfile(userId: string): Promise<AmbassadorProfile | null> {
    await mockDelay();
    return userId === mockAmbassadorProfile.userId ? { ...mockAmbassadorProfile } : null;
  }
  async getReferralLinks(userId: string): Promise<ReferralLink[]> {
    await mockDelay();
    return mockReferralLinks.filter(l => l.ambassadorId === userId);
  }
  async getPromoCodes(userId: string): Promise<PromoCode[]> {
    await mockDelay();
    return mockPromoCodes; // Simulating global for now
  }
  async getSales(userId: string): Promise<ReferralSale[]> {
    await mockDelay();
    return [];
  }
  async getCommissions(userId: string): Promise<CommissionTransaction[]> {
    await mockDelay();
    return mockCommissionTransactions.filter(c => c.ambassadorId === userId);
  }
  async getPayoutRequests(userId: string): Promise<PayoutRequest[]> {
    await mockDelay();
    return [];
  }
}
