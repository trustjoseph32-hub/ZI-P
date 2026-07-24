import { Order, OrderStatus } from '../../domain/order/types';

export interface OrderFilters {
  status?: OrderStatus;
  userId?: string;
}

export interface CreateOrderInput {
  userId: string;
  items: { variantId: string; quantity: number; price: number }[];
}

export interface OrderRepository {
  getAll(filters?: OrderFilters): Promise<Order[]>;
  getById(id: string): Promise<Order | null>;
  getByUserId(userId: string): Promise<Order[]>;
  create(input: CreateOrderInput): Promise<Order>;
  updateStatus(orderId: string, status: OrderStatus): Promise<Order>;
}
