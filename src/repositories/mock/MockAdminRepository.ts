import { AdminRepository, AdminDashboardSummary } from '../contracts/AdminRepository';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockUsers, mockOrders } from '../../data/mock/seedData';

export class MockAdminRepository implements AdminRepository {
  async getDashboardSummary(): Promise<AdminDashboardSummary> {
    await mockDelay();
    return { totalUsers: Object.keys(mockUsers).length, totalOrders: mockOrders.length, totalRevenue: mockOrders.reduce((sum, o) => sum + o.totalAmount, 0) };
  }
  async getUsers(filters?: any): Promise<any[]> {
    await mockDelay();
    return Object.values(mockUsers);
  }
  async getOrders(filters?: any): Promise<any[]> {
    await mockDelay();
    return mockOrders;
  }
  async getRoleApplications(filters?: any): Promise<any[]> {
    await mockDelay();
    return [];
  }
}
