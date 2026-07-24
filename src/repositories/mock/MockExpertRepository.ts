import { ExpertRepository } from '../contracts/ExpertRepository';
import { ExpertProfile, ExpertRecommendation, ExpertClient } from '../../domain/expert/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockExpertProfile, mockExpertRecommendations, mockExpertClients } from '../../data/mock/seedData';

export class MockExpertRepository implements ExpertRepository {
  async getProfile(userId: string): Promise<ExpertProfile | null> {
    await mockDelay();
    return userId === mockExpertProfile.userId ? { ...mockExpertProfile } : null;
  }
  async getRecommendations(userId: string): Promise<ExpertRecommendation[]> {
    await mockDelay();
    return mockExpertRecommendations.filter(r => r.expertId === userId);
  }
  async getClients(userId: string): Promise<ExpertClient[]> {
    await mockDelay();
    return mockExpertClients.filter(c => c.expertId === userId);
  }
  async getCommissions(userId: string): Promise<any[]> {
    await mockDelay();
    return [];
  }
}
