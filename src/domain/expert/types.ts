export interface ExpertProfile {
  userId: string;
  specialty: string;
  bio: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
}

export interface ExpertRecommendation {
  id: string;
  expertId: string;
  clientId: string;
  productIds: string[];
  notes: string;
  createdAt: string;
}

export interface ExpertClient {
  id: string;
  expertId: string;
  userId: string;
  status: 'active' | 'inactive';
}
