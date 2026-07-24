import { CartRepository, AddToCartInput } from '../contracts/CartRepository';
import { Cart } from '../../domain/order/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { storageAdapter } from '../../infrastructure/persistence/storageAdapter';

export class MockCartRepository implements CartRepository {
  private getCartKey(userId?: string) {
    return userId ? `demo_cart_${userId}` : 'demo_cart_guest';
  }

  async getCart(userId?: string): Promise<Cart> {
    await mockDelay();
    const cart = storageAdapter.get<Cart>(this.getCartKey(userId));
    return cart || { items: [], totalPrice: 0 };
  }

  async addItem(input: AddToCartInput, userId?: string): Promise<Cart> {
    await mockDelay();
    const cart = await this.getCart(userId);
    const existingItem = cart.items.find(i => i.variantId === input.variantId);
    if (existingItem) {
      existingItem.quantity += input.quantity;
    } else {
      cart.items.push(input);
    }
    
    cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
    storageAdapter.set(this.getCartKey(userId), cart);

    return cart;
  }

  async updateQuantity(variantId: string, quantity: number, userId?: string): Promise<Cart> {
    await mockDelay();
    const cart = await this.getCart(userId);
    const item = cart.items.find(i => i.variantId === variantId);
    if (item) {
      item.quantity = quantity;
    }
    
    cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
    storageAdapter.set(this.getCartKey(userId), cart);

    return cart;
  }

  async removeItem(variantId: string, userId?: string): Promise<Cart> {
    await mockDelay();
    const cart = await this.getCart(userId);
    cart.items = cart.items.filter(i => i.variantId !== variantId);
    
    cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
    storageAdapter.set(this.getCartKey(userId), cart);

    return cart;
  }

  async clearCart(userId?: string): Promise<void> {
    await mockDelay();
    storageAdapter.remove(this.getCartKey(userId));
  }
}
