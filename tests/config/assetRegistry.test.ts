import { describe, it, expect } from 'vitest';
import { assetRegistry } from '../../src/config/assetRegistry';

describe('Asset Registry', () => {
  it('should have required categories', () => {
    expect(assetRegistry).toHaveProperty('brand');
    expect(assetRegistry).toHaveProperty('backgrounds');
    expect(assetRegistry).toHaveProperty('decorations');
    expect(assetRegistry).toHaveProperty('products');
    expect(assetRegistry).toHaveProperty('founder');
    expect(assetRegistry).toHaveProperty('team');
    expect(assetRegistry).toHaveProperty('reviews');
    expect(assetRegistry).toHaveProperty('events');
    expect(assetRegistry).toHaveProperty('content');
    expect(assetRegistry).toHaveProperty('placeholders');
  });

  it('should have placeholders for immunity, men, women, antistress', () => {
    expect(assetRegistry.placeholders).toHaveProperty('immunity');
    expect(assetRegistry.placeholders).toHaveProperty('men');
    expect(assetRegistry.placeholders).toHaveProperty('women');
    expect(assetRegistry.placeholders).toHaveProperty('antistress');
  });
});
