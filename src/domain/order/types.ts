import { ProductType, DeliveryProfile } from '../product/types';
export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type DeliveryStatus = 'pending' | 'in_transit' | 'delivered';

export interface CartDeliveryCompatibility {
  compatible: boolean;
  profiles: DeliveryProfile[];
  requiresSplitShipment: boolean;
  warnings: string[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  productType: ProductType;
  quantity: number;
  unitPrice: number;
  deliveryProfile?: DeliveryProfile;
  requiresColdChain?: boolean;
  isDemoData?: boolean;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
}

export interface OrderItem {
  id: string;
  variantId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryStatus: DeliveryStatus;
  createdAt: string;
}
