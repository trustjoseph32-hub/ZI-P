import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { storageAdapter } from '../../../infrastructure/persistence/storageAdapter';

interface ComparisonState {
  productIds: string[];
  addProduct: (id: string) => void;
  removeProduct: (id: string) => void;
  clearComparison: () => void;
  hasProduct: (id: string) => boolean;
}

const customStorage: StateStorage = {
  getItem: (name) => {
    const val = storageAdapter.get<any>(name);
    return val ? JSON.stringify(val) : null;
  },
  setItem: (name, value) => {
    storageAdapter.set(name, JSON.parse(value));
  },
  removeItem: (name) => {
    storageAdapter.remove(name);
  }
};

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      productIds: [],
      addProduct: (id) => {
        const { productIds } = get();
        if (productIds.includes(id)) return;
        if (productIds.length >= 4) return;
        set({ productIds: [...productIds, id] });
      },
      removeProduct: (id) => {
        const { productIds } = get();
        set({ productIds: productIds.filter((pid) => pid !== id) });
      },
      clearComparison: () => set({ productIds: [] }),
      hasProduct: (id) => get().productIds.includes(id),
    }),
    {
      name: 'product-comparison',
      storage: createJSONStorage(() => customStorage),
    }
  )
);
