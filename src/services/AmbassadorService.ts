import { AmbassadorRepository } from '../repositories/contracts/AmbassadorRepository';
import { AmbassadorProfile, ReferralLink, PromoCode, CommissionTransaction } from '../domain/ambassador/types';

export class AmbassadorService {
  constructor(private ambassadorRepo: AmbassadorRepository) {}
  async getProfile(userId: string): Promise<AmbassadorProfile | null> { return this.ambassadorRepo.getProfile(userId); }
  async getReferralLinks(userId: string): Promise<ReferralLink[]> { return this.ambassadorRepo.getReferralLinks(userId); }
  async getPromoCodes(userId: string): Promise<PromoCode[]> { return this.ambassadorRepo.getPromoCodes(userId); }
  async getSales(userId: string): Promise<any[]> { return this.ambassadorRepo.getSales(userId); }
  async getCommissions(userId: string): Promise<CommissionTransaction[]> { return this.ambassadorRepo.getCommissions(userId); }
}
