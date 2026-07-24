import { create } from 'zustand';
import { storageAdapter } from '../../infrastructure/persistence/storageAdapter';
import { toast } from 'sonner';
import { useAuthStore } from './authStore';

export interface MockRuntimeConfig {
  forceError: boolean;
  slowMode: boolean;
  delayMultiplier: number;
}

const DEFAULT_CONFIG: MockRuntimeConfig = {
  forceError: false,
  slowMode: false,
  delayMultiplier: 1,
};

const CONFIG_KEY = 'demo_mock_config';

interface MockConfigState extends MockRuntimeConfig {
  setForceError: (val: boolean) => void;
  setSlowMode: (val: boolean) => void;
  resetDemoState: () => void;
}

export const useMockConfigStore = create<MockConfigState>((set) => ({
  ...DEFAULT_CONFIG,
  ...(storageAdapter.get<MockRuntimeConfig>(CONFIG_KEY) || {}),
  
  setForceError: (val: boolean) => {
    set((state) => {
      const newState = { ...state, forceError: val };
      storageAdapter.set(CONFIG_KEY, { forceError: val, slowMode: state.slowMode, delayMultiplier: state.delayMultiplier });
      return newState;
    });
  },
  
  setSlowMode: (val: boolean) => {
    set((state) => {
      const newState = { ...state, slowMode: val, delayMultiplier: val ? 3 : 1 };
      storageAdapter.set(CONFIG_KEY, { forceError: state.forceError, slowMode: val, delayMultiplier: newState.delayMultiplier });
      return newState;
    });
  },

  resetDemoState: () => {
    // Delete only specific keys
    const keysToRemove = [
      'demo_auth_session',
      'demo_mock_config',
      'demo_cart',
      'demo_toolbar_open'
      // Add more if needed
    ];
    
    keysToRemove.forEach(key => storageAdapter.remove(key));
    
    set({ ...DEFAULT_CONFIG });
    useAuthStore.getState().logout();
    
    toast.success('Демо-состояние сброшено');
    
    setTimeout(() => {
      window.location.href = '/demo';
    }, 500);
  }
}));
