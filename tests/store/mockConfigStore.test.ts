import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useMockConfigStore } from '../../src/app/store/mockConfigStore';
import { useAuthStore } from '../../src/app/store/authStore';
import { storageAdapter } from '../../src/infrastructure/persistence/storageAdapter';
import { services } from '../../src/app/providers/serviceContainer';

describe('Demo reset', () => {
  beforeEach(() => {
    vi.stubGlobal('window', {
      location: { href: '' }
    });
    
    // Stub storage adapter to prevent errors during reset
    vi.spyOn(storageAdapter, 'remove').mockImplementation(() => {});
    vi.spyOn(storageAdapter, 'clear').mockImplementation(() => {});
    
    // Inject mock auth repository
    vi.spyOn(services.auth, 'logout').mockResolvedValue(undefined);
    
    useMockConfigStore.setState({ forceError: true, slowMode: true, delayMultiplier: 3 });
    useAuthStore.setState({ session: { userId: '1', roles: [], activeRole: 'customer', roleStatuses: { customer: 'approved', ambassador: 'not_requested', expert: 'not_requested', admin: 'not_requested' }, createdAt: '', isDemoData: true } });
  });
  
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should reset demo state', () => {
    useMockConfigStore.getState().resetDemoState();
    
    const state = useMockConfigStore.getState();
    expect(state.forceError).toBe(false);
    expect(state.slowMode).toBe(false);
    
    // authState logout is async but zustand set({session: null}) is synchronous in authStore logout. Wait, resetDemoState calls `useAuthStore.getState().logout()`, but does not `await` it. 
    // And authStore logout is: 
    // logout: async () => {
    //  await services.auth.logout();
    //  set({ session: null });
    // }
    // Thus set({ session: null }) will happen on the next microtask.
  });

  it('should clear session after reset', async () => {
    useMockConfigStore.getState().resetDemoState();
    
    // wait for promises to resolve
    await new Promise(resolve => setTimeout(resolve, 0));

    const authState = useAuthStore.getState();
    expect(authState.session).toBeNull();
  });
});
