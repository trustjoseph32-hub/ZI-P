import { isSupplementProduct } from '../../src/domain/product/types';
import { describe, it, expect } from 'vitest';
import { MockProductRepository } from '../../src/repositories/mock/MockProductRepository';

describe('MockProductRepository', () => {
  const repo = new MockProductRepository();

  it('should return all supplements', async () => {
    const list = await repo.getList();
    expect(list.items.length).toBeGreaterThan(0);
    expect(list.items[0].type).toBe('supplement');
  });

  it('should filter by tasks', async () => {
    const list = await repo.getList({ tasks: ['task-1'] });
    expect(list.items.length).toBeGreaterThan(0);
    list.items.forEach(p => {
      expect((isSupplementProduct(p) ? p.taskIds : [])).toContain('task-1');
    });
  });

  it('should filter by states', async () => {
    const list = await repo.getList({ states: ['state-1'] });
    expect(list.items.length).toBeGreaterThan(0);
    list.items.forEach(p => {
      expect((isSupplementProduct(p) ? p.stateIds : [])).toContain('state-1');
    });
  });

  it('should filter by audiences', async () => {
    const list = await repo.getList({ audiences: ['aud-1'] });
    expect(list.items.length).toBeGreaterThan(0);
    list.items.forEach(p => {
      expect((isSupplementProduct(p) ? p.audienceIds : [])).toContain('aud-1');
    });
  });

  it('should search by name', async () => {
    const list = await repo.getList({ search: 'иммунитет' });
    expect(list.items.length).toBeGreaterThan(0);
    expect(list.items[0].name.toLowerCase()).toContain('иммунитет');
  });

  it('should sort price desc', async () => {
    const list = await repo.getList({ sort: 'price_desc' });
    expect(list.items.length).toBeGreaterThan(1);
    expect(list.items[0].price).toBeGreaterThanOrEqual(list.items[1].price);
  });

  it('should get product by slug', async () => {
    const p = await repo.getBySlug('immunity');
    expect(p).not.toBeNull();
    expect(p?.slug).toBe('immunity');
  });

  it('should return null for unknown slug', async () => {
    const p = await repo.getBySlug('unknown-slug');
    expect(p).toBeNull();
  });
});
