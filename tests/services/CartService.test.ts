import { describe, it, expect } from 'vitest';
import { CartService } from '../../src/services/CartService';
import { MockCartRepository } from '../../src/repositories/mock/MockCartRepository';

describe('CartService', () => {
  it('should analyze compatibility correctly', () => {
    const service = new CartService(new MockCartRepository());
    
    // Both standard
    const res1 = service.analyzeCartDeliveryCompatibility([
      { productId: '1', variantId: 'v1', productType: 'supplement', quantity: 1, unitPrice: 100, deliveryProfile: 'standard', requiresColdChain: false },
      { productId: '2', variantId: 'v2', productType: 'eco', quantity: 1, unitPrice: 200, deliveryProfile: 'standard', requiresColdChain: false }
    ]);
    expect(res1.compatible).toBe(true);
    expect(res1.requiresSplitShipment).toBe(false);

    // standard + pickup-only
    const res2 = service.analyzeCartDeliveryCompatibility([
      { productId: '1', variantId: 'v1', productType: 'supplement', quantity: 1, unitPrice: 100, deliveryProfile: 'standard', requiresColdChain: false },
      { productId: '3', variantId: 'v3', productType: 'eco', quantity: 1, unitPrice: 200, deliveryProfile: 'pickup-only', requiresColdChain: false }
    ]);
    expect(res2.compatible).toBe(false);
    expect(res2.requiresSplitShipment).toBe(true);

    // standard + cold chain
    const res3 = service.analyzeCartDeliveryCompatibility([
      { productId: '1', variantId: 'v1', productType: 'supplement', quantity: 1, unitPrice: 100, deliveryProfile: 'standard', requiresColdChain: false },
      { productId: '4', variantId: 'v4', productType: 'eco', quantity: 1, unitPrice: 200, deliveryProfile: 'chilled', requiresColdChain: true }
    ]);
    expect(res3.compatible).toBe(true);
    expect(res3.warnings).toContain('В корзине есть товары, требующие температурного режима (Cold Chain).');
    
    // standard + local-only
    const res4 = service.analyzeCartDeliveryCompatibility([
      { productId: '1', variantId: 'v1', productType: 'supplement', quantity: 1, unitPrice: 100, deliveryProfile: 'standard', requiresColdChain: false },
      { productId: '5', variantId: 'v5', productType: 'eco', quantity: 1, unitPrice: 200, deliveryProfile: 'local-only', requiresColdChain: false }
    ]);
    expect(res4.compatible).toBe(true); // technically split is false, but warning is added
    expect(res4.warnings.length).toBeGreaterThan(0);
    // standard + frozen
    const res5 = service.analyzeCartDeliveryCompatibility([
      { productId: '1', variantId: 'v1', productType: 'supplement', quantity: 1, unitPrice: 100, deliveryProfile: 'standard', requiresColdChain: false },
      { productId: '6', variantId: 'v6', productType: 'eco', quantity: 1, unitPrice: 200, deliveryProfile: 'frozen', requiresColdChain: true }
    ]);
    expect(res5.compatible).toBe(true);
    expect(res5.profiles).toContain('frozen');
    expect(res5.warnings).toContain('В корзине есть товары, требующие температурного режима (Cold Chain).');
  });
});
