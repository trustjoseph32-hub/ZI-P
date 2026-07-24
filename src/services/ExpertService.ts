import { ExpertRepository } from '../repositories/contracts/ExpertRepository';
import { ExpertProfile, ExpertRecommendation, ExpertClient } from '../domain/expert/types';

export class ExpertService {
  constructor(private expertRepo: ExpertRepository) {}
  async getProfile(userId: string): Promise<ExpertProfile | null> { return this.expertRepo.getProfile(userId); }
  async getRecommendations(userId: string): Promise<ExpertRecommendation[]> { return this.expertRepo.getRecommendations(userId); }
  async getClients(userId: string): Promise<ExpertClient[]> { return this.expertRepo.getClients(userId); }
  async getCommissions(userId: string): Promise<any[]> { return this.expertRepo.getCommissions(userId); }
}
