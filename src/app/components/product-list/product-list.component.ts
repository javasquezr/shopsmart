import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products$: Observable<Product[]>;
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  selectedCategory: string = 'all';
  categories: string[] = [];

  constructor(private productService: ProductService) {
    this.products$ = this.productService.getProducts();
  }

  ngOnInit(): void {
    this.products$.subscribe(products => {
      this.filteredProducts = products;
      this.updateCategories(products);
      this.applyFilters();
    });
  }

  /**
   * Actualizar categorías
   */
  private updateCategories(products: Product[]): void {
    const uniqueCategories = new Set(products.map(p => p.category));
    this.categories = Array.from(uniqueCategories);
  }

  /**
   * Aplicar filtros
   */
  applyFilters(): void {
    this.products$.subscribe(products => {
      let filtered = [...products];

      // Filtrar por búsqueda
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search)
        );
      }

      // Filtrar por categoría
      if (this.selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === this.selectedCategory);
      }

      this.filteredProducts = filtered;
    }).unsubscribe();
  }

  /**
   * Limpiar filtros
   */
  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.applyFilters();
  }
}

