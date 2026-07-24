export interface AdminDashboardSummary {
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
}

export interface AdminRepository {
  getDashboardSummary(): Promise<AdminDashboardSummary>;
  getUsers(filters?: any): Promise<any[]>;
  getOrders(filters?: any): Promise<any[]>;
  getRoleApplications(filters?: any): Promise<any[]>;
}
