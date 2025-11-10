import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  constructor() {
    this.loadCart();
  }

  /**
   * Cargar carrito desde LocalStorage
   */
  private loadCart(): void {
    const stored = localStorage.getItem('shopsmart_cart');
    if (stored) {
      try {
        const cart = JSON.parse(stored);
        const cartWithDates = cart.map((item: any) => ({
          ...item,
          product: {
            ...item.product,
            createdAt: new Date(item.product.createdAt),
            updatedAt: new Date(item.product.updatedAt)
          }
        }));
        this.cartSubject.next(cartWithDates);
      } catch (error) {
        console.error('Error al cargar carrito:', error);
      }
    }
  }

  /**
   * Guardar carrito en LocalStorage
   */
  private saveCart(cart: CartItem[]): void {
    localStorage.setItem('shopsmart_cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  /**
   * Agregar producto al carrito
   */
  addToCart(product: Product, quantity: number = 1): void {
    const current = this.cartSubject.value;
    const existingItem = current.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      current.push({ product, quantity });
    }

    this.saveCart([...current]);
  }

  /**
   * Eliminar producto del carrito
   */
  removeFromCart(productId: string): void {
    const current = this.cartSubject.value;
    const filtered = current.filter(item => item.product.id !== productId);
    this.saveCart(filtered);
  }

  /**
   * Actualizar cantidad
   */
  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const current = this.cartSubject.value;
    const item = current.find(item => item.product.id === productId);
    
    if (item) {
      item.quantity = quantity;
      this.saveCart([...current]);
    }
  }

  /**
   * Limpiar carrito
   */
  clearCart(): void {
    this.saveCart([]);
  }

  /**
   * Obtener total del carrito
   */
  getTotal(): number {
    return this.cartSubject.value.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }

  /**
   * Obtener cantidad de items
   */
  getItemCount(): number {
    return this.cartSubject.value.reduce((count, item) => {
      return count + item.quantity;
    }, 0);
  }
}

