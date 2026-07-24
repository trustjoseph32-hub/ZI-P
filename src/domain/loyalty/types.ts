export interface LoyaltyLevel {
  id: string;
  name: string;
  requiredPoints: number;
  discountPercentage: number;
}

export interface LoyaltyAccount {
  userId: string;
  levelId: string;
  pointsBalance: number;
}

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earn' | 'spend';
  description: string;
  createdAt: string;
}

export interface PersonalOffer {
  id: string;
  userId: string;
  title: string;
  description: string;
  discountPercentage: number;
  expiresAt: string;
  isUsed: boolean;
}
