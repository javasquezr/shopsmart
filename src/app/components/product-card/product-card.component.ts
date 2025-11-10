import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  /**
   * Agregar al carrito
   */
  addToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product, 1);
  }

  /**
   * Ver detalle
   */
  viewDetail(): void {
    this.router.navigate(['/product', this.product.id]);
  }

  /**
   * Obtener imagen por defecto
   */
  getImageUrl(): string {
    return this.product.image || 'https://via.placeholder.com/400x300?text=No+Image';
  }
}

