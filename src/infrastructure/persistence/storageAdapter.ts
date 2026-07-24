export const storageAdapter = {
  get<T>(key: string): T | null {
    try {
      if (typeof window === 'undefined') return null;
      const item = window.localStorage.getItem(key);
      if (!item) return null;
      return JSON.parse(item) as T;
    } catch (e) {
      console.warn(`Error reading from localStorage for key ${key}:`, e);
      return null;
    }
  },
  set<T>(key: string, value: T): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error writing to localStorage for key ${key}:`, e);
    }
  },
  remove(key: string): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.removeItem(key);
    } catch (e) {
      console.warn(`Error removing from localStorage for key ${key}:`, e);
    }
  },
  clear(): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.clear();
    } catch (e) {
      console.warn('Error clearing localStorage:', e);
    }
  }
};
