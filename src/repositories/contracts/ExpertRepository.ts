import { ExpertProfile, ExpertRecommendation, ExpertClient } from '../../domain/expert/types';

export interface ExpertRepository {
  getProfile(userId: string): Promise<ExpertProfile | null>;
  getRecommendations(userId: string): Promise<ExpertRecommendation[]>;
  getClients(userId: string): Promise<ExpertClient[]>;
  getCommissions(userId: string): Promise<any[]>;
}
