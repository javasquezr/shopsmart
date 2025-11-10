import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CartItem } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cartItems$: Observable<CartItem[]>;
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {
    this.cartItems$ = this.cartService.cart$;
  }

  ngOnInit(): void {
    this.cartItems$.subscribe(items => {
      this.total = this.cartService.getTotal();
    });
  }

  /**
   * Actualizar cantidad
   */
  updateQuantity(productId: string, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
    this.total = this.cartService.getTotal();
  }

  /**
   * Eliminar item
   */
  removeItem(productId: string): void {
    this.cartService.removeFromCart(productId);
    this.total = this.cartService.getTotal();
  }

  /**
   * Ir a checkout
   */
  checkout(): void {
    this.router.navigate(['/checkout']);
  }

  /**
   * Limpiar carrito
   */
  clearCart(): void {
    if (confirm('¿Estás seguro de que deseas limpiar el carrito?')) {
      this.cartService.clearCart();
      this.total = 0;
    }
  }
}

