export interface AmbassadorProfile {
  userId: string;
  referralCode: string;
  totalCommissions: number;
  availableBalance: number;
}

export interface ReferralLink {
  id: string;
  ambassadorId: string;
  url: string;
  clicks: number;
}

export interface PromoCode {
  id: string;
  code: string;
  discountPercentage: number;
  isActive: boolean;
}

export interface ReferralSale {
  id: string;
  ambassadorId: string;
  orderId: string;
  amount: number;
  commission: number;
  createdAt: string;
}

export interface CommissionTransaction {
  id: string;
  ambassadorId: string;
  orderId: string;
  amount: number;
  createdAt: string;
}

export interface PayoutRequest {
  id: string;
  ambassadorId: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  createdAt: string;
}
