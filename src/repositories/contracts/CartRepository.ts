import { Cart, CartItem } from '../../domain/order/types';

export interface AddToCartInput extends CartItem {}

export interface CartRepository {
  getCart(userId?: string): Promise<Cart>;
  addItem(input: AddToCartInput, userId?: string): Promise<Cart>;
  updateQuantity(variantId: string, quantity: number, userId?: string): Promise<Cart>;
  removeItem(variantId: string, userId?: string): Promise<Cart>;
  clearCart(userId?: string): Promise<void>;
}
