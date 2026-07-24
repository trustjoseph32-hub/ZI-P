import { describe, it, expect, beforeEach, vi } from 'vitest';
import { storageAdapter } from '../../src/infrastructure/persistence/storageAdapter';

describe('storageAdapter', () => {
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
  });

  it('handles operations when no window is defined', () => {
    vi.unstubAllGlobals();
    expect(storageAdapter.get('key')).toBeNull();
    // Setting should not throw
    expect(() => storageAdapter.set('key', 'value')).not.toThrow();
  });

  it('should write and read data correctly', () => {
    storageAdapter.set('test_key', { a: 1 });
    expect(storageAdapter.get('test_key')).toEqual({ a: 1 });
  });

  it('should remove data correctly', () => {
    storageAdapter.set('test_key', { a: 1 });
    storageAdapter.remove('test_key');
    expect(storageAdapter.get('test_key')).toBeNull();
  });

  it('should handle corrupted JSON', () => {
    store['test_key'] = '{ invalid json';
    expect(storageAdapter.get('test_key')).toBeNull();
  });

  it('should handle incompatible data version (if applicable)', () => {
    // Note: Since storageAdapter doesn't enforce schema right now, 
    // this test just ensures it can safely read strings or objects.
    store['test_key'] = '"just a string"';
    expect(storageAdapter.get('test_key')).toEqual('just a string');
  });

  it('should delete only specified key', () => {
    storageAdapter.set('key1', 1);
    storageAdapter.set('key2', 2);
    storageAdapter.remove('key1');
    expect(storageAdapter.get('key1')).toBeNull();
    expect(storageAdapter.get('key2')).toBe(2);
  });
});
