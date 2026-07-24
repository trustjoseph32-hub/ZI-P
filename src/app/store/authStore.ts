import { create } from 'zustand';
import { UserRole } from '../../domain/user/types';
import { DemoSession } from '../../domain/auth/types';
import { services } from '../providers/serviceContainer';
import { toast } from 'sonner';

interface AuthState {
  session: DemoSession | null;
  isLoading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
  initSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isLoading: true,
  login: async (userId: string) => {
    try {
      set({ isLoading: true });
      const session = await services.auth.login(userId);
      set({ session, isLoading: false });
      toast.success('Вы успешно вошли в систему');
    } catch (e: any) {
      set({ isLoading: false });
      toast.error(e.message || 'Ошибка входа');
      throw e;
    }
  },
  logout: async () => {
    await services.auth.logout();
    set({ session: null });
    toast.info('Вы вышли из системы');
  },
  switchRole: async (role: UserRole) => {
    try {
      set({ isLoading: true });
      const session = await services.auth.switchRole(role);
      set({ session, isLoading: false });
      toast.success(`Роль переключена на ${role}`);
    } catch (e: any) {
      set({ isLoading: false });
      toast.error(e.message || 'Ошибка переключения роли');
      throw e;
    }
  },
  initSession: async () => {
    try {
      const session = await services.auth.checkSession();
      set({ session, isLoading: false });
    } catch {
      set({ session: null, isLoading: false });
    }
  }
}));
