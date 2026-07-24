import { AdminRepository, AdminDashboardSummary } from '../repositories/contracts/AdminRepository';

export class AdminService {
  constructor(private adminRepo: AdminRepository) {}
  async getDashboardSummary(): Promise<AdminDashboardSummary> { return this.adminRepo.getDashboardSummary(); }
  async getUsers(filters?: any): Promise<any[]> { return this.adminRepo.getUsers(filters); }
  async getOrders(filters?: any): Promise<any[]> { return this.adminRepo.getOrders(filters); }
  async getRoleApplications(filters?: any): Promise<any[]> { return this.adminRepo.getRoleApplications(filters); }
}
