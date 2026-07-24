import { OrderRepository, OrderFilters, CreateOrderInput } from '../contracts/OrderRepository';
import { Order, OrderStatus } from '../../domain/order/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockOrders } from '../../data/mock/seedData';
import { MockApiError } from '../../infrastructure/errors/MockApiError';

export class MockOrderRepository implements OrderRepository {
  async getAll(filters?: OrderFilters): Promise<Order[]> {
    await mockDelay();
    let result = [...mockOrders];
    if (filters?.userId) result = result.filter(o => o.userId === filters.userId);
    if (filters?.status) result = result.filter(o => o.status === filters.status);
    return result;
  }

  async getById(id: string): Promise<Order | null> {
    await mockDelay();
    return mockOrders.find(o => o.id === id) || null;
  }

  async getByUserId(userId: string): Promise<Order[]> {
    await mockDelay();
    return mockOrders.filter(o => o.userId === userId);
  }

  async create(input: CreateOrderInput): Promise<Order> {
    await mockDelay();
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      userId: input.userId,
      items: input.items.map((i, idx) => ({ id: `oi-${Date.now()}-${idx}`, ...i })),
      totalAmount: input.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      status: 'new',
      paymentStatus: 'pending',
      deliveryStatus: 'pending',
      createdAt: new Date().toISOString()
    };
    return newOrder;
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    await mockDelay();
    const order = mockOrders.find(o => o.id === orderId);
    if (!order) throw new MockApiError('Order not found', 404);
    return { ...order, status };
  }
}
