import { describe, it, expect, beforeEach, vi } from 'vitest';
import { MockAuthRepository } from '../../src/repositories/mock/MockAuthRepository';
import { storageAdapter } from '../../src/infrastructure/persistence/storageAdapter';
import { MockApiError } from '../../src/infrastructure/errors/MockApiError';

describe('MockAuthRepository', () => {
  let repo: MockAuthRepository;
  let store: Record<string, string> = {};

  beforeEach(() => {
    store = {};
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => { store[key] = value; },
        removeItem: (key: string) => { delete store[key]; },
        clear: () => { store = {}; },
      }
    });
    
    storageAdapter.clear();
    repo = new MockAuthRepository();
  });

  it('should authenticate a known user and save session', async () => {
    const session = await repo.loginAs('user-1'); // customer
    expect(session.activeRole).toBe('customer');
    expect(storageAdapter.get('demo_auth_session')).toEqual(session);
  });

  it('should restore session from storage', async () => {
    await repo.loginAs('user-1');
    const session = await repo.getSession();
    expect(session).not.toBeNull();
    expect(session?.activeRole).toBe('customer');
  });

  it('should clear session on logout', async () => {
    await repo.loginAs('user-1');
    await repo.logout();
    const session = await repo.getSession();
    expect(session).toBeNull();
  });

  it('should switch approved role', async () => {
    const session = await repo.loginAs('user-2'); // ambassador (roles: customer, ambassador, both approved)
    const newSession = await repo.switchRole('customer');
    expect(newSession.activeRole).toBe('customer');
  });

  it('should deny switching to unassigned role', async () => {
    await repo.loginAs('user-1'); // only customer
    await expect(repo.switchRole('admin')).rejects.toThrow(MockApiError);
  });
  
  it('should deny switching to non-approved role', async () => {
    await repo.loginAs('user-2'); // ambassador (customer approved, ambassador approved, admin not requested)
    await expect(repo.switchRole('admin')).rejects.toThrow(MockApiError);
  });
});
