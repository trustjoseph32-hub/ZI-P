import { AmbassadorProfile, ReferralLink, PromoCode, CommissionTransaction, ReferralSale, PayoutRequest } from '../../domain/ambassador/types';

export interface AmbassadorRepository {
  getProfile(userId: string): Promise<AmbassadorProfile | null>;
  getReferralLinks(userId: string): Promise<ReferralLink[]>;
  getPromoCodes(userId: string): Promise<PromoCode[]>;
  getSales(userId: string): Promise<ReferralSale[]>;
  getCommissions(userId: string): Promise<CommissionTransaction[]>;
  getPayoutRequests(userId: string): Promise<PayoutRequest[]>;
}
