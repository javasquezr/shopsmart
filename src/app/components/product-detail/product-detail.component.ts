import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(productId);
    }
  }

  /**
   * Cargar producto
   */
  private loadProduct(id: string): void {
    this.product = this.productService.getProductById(id);
    if (!this.product) {
      this.router.navigate(['/']);
    }
  }

  /**
   * Agregar al carrito
   */
  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
      alert('Producto agregado al carrito');
    }
  }

  /**
   * Aumentar cantidad
   */
  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  /**
   * Disminuir cantidad
   */
  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  /**
   * Obtener imagen
   */
  getImageUrl(): string {
    return this.product?.image || 'https://via.placeholder.com/600x400?text=No+Image';
  }

  /**
   * Volver atrás
   */
  goBack(): void {
    this.router.navigate(['/']);
  }
}

