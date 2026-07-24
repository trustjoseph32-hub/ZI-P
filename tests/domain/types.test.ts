import { describe, it, expect } from 'vitest';
import { isSupplementProduct, isEcoProduct, Product } from '../../src/domain/product/types';

describe('Product Types Guards', () => {
  it('should correctly identify supplement product', () => {
    const supplement = { type: 'supplement' } as Product;
    expect(isSupplementProduct(supplement)).toBe(true);
    expect(isEcoProduct(supplement)).toBe(false);
  });

  it('should correctly identify eco product', () => {
    const eco = { type: 'eco' } as Product;
    expect(isEcoProduct(eco)).toBe(true);
    expect(isSupplementProduct(eco)).toBe(false);
  });
});
