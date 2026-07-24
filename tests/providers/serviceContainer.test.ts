import { describe, it, expect } from 'vitest';
import { services } from '../../src/app/providers/serviceContainer';
import { services as services2 } from '../../src/app/providers/serviceContainer';

describe('Service Container', () => {
  it('should have all services initialized', () => {
    expect(services.auth).toBeDefined();
    expect(services.catalog).toBeDefined();
    expect(services.user).toBeDefined();
    expect(services.cart).toBeDefined();
    expect(services.order).toBeDefined();
    expect(services.loyalty).toBeDefined();
    expect(services.ambassador).toBeDefined();
    expect(services.expert).toBeDefined();
    expect(services.content).toBeDefined();
    expect(services.admin).toBeDefined();
    expect(services.contact).toBeDefined();
  });

  it('should not contain undefined values', () => {
    Object.values(services).forEach(service => {
      expect(service).not.toBeUndefined();
    });
  });

  it('should act as a singleton', () => {
    expect(services).toBe(services2);
    expect(services.auth).toBe(services2.auth);
  });
});
