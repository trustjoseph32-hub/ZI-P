import { OrderRepository, OrderFilters, CreateOrderInput } from '../repositories/contracts/OrderRepository';
import { Order, OrderStatus } from '../domain/order/types';

export class OrderService {
  constructor(private orderRepo: OrderRepository) {}

  async getOrders(filters?: OrderFilters): Promise<Order[]> {
    return this.orderRepo.getAll(filters);
  }

  async getOrder(id: string): Promise<Order | null> {
    return this.orderRepo.getById(id);
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    if (!input.items.length) throw new Error('Order must contain at least one item');
    return this.orderRepo.create(input);
  }

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
    return this.orderRepo.updateStatus(orderId, status);
  }
}
