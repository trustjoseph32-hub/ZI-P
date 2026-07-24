import { CartRepository, AddToCartInput } from '../repositories/contracts/CartRepository';
import { Cart, CartItem, CartDeliveryCompatibility } from '../domain/order/types';
import { DeliveryProfile } from '../domain/product/types';

export class CartService {
  constructor(private cartRepo: CartRepository) {}

  async getCart(userId?: string): Promise<Cart> {
    return this.cartRepo.getCart(userId);
  }

  async addItem(input: AddToCartInput, userId?: string): Promise<Cart> {
    if (input.quantity <= 0) throw new Error('Quantity must be greater than 0');
    return this.cartRepo.addItem(input, userId);
  }

  async updateQuantity(variantId: string, quantity: number, userId?: string): Promise<Cart> {
    if (quantity <= 0) throw new Error('Quantity must be greater than 0');
    return this.cartRepo.updateQuantity(variantId, quantity, userId);
  }

  async removeItem(variantId: string, userId?: string): Promise<Cart> {
    return this.cartRepo.removeItem(variantId, userId);
  }

  async clearCart(userId?: string): Promise<void> {
    return this.cartRepo.clearCart(userId);
  }

  analyzeCartDeliveryCompatibility(items: CartItem[]): CartDeliveryCompatibility {
    const profiles = new Set<DeliveryProfile>();
    let requiresColdChain = false;
    let localOnly = false;
    let pickupOnly = false;
    let hasStandard = false;
    
    items.forEach(item => {
      if (item.deliveryProfile) profiles.add(item.deliveryProfile);
      if (item.requiresColdChain) requiresColdChain = true;
      if (item.deliveryProfile === 'local-only') localOnly = true;
      if (item.deliveryProfile === 'pickup-only') pickupOnly = true;
      if (item.deliveryProfile === 'standard') hasStandard = true;
    });

    const warnings: string[] = [];
    let requiresSplitShipment = false;
    
    if (pickupOnly && (hasStandard || requiresColdChain || localOnly)) {
      requiresSplitShipment = true;
      warnings.push('Некоторые товары доступны только для самовывоза.');
    }
    
    if (localOnly && hasStandard) {
      warnings.push('В корзине есть локальные товары. Доставка возможна только в пределах региона.');
    }

    if (requiresColdChain) {
      warnings.push('В корзине есть товары, требующие температурного режима (Cold Chain).');
    }

    return {
      compatible: !requiresSplitShipment,
      profiles: Array.from(profiles),
      requiresSplitShipment,
      warnings
    };
  }
}
