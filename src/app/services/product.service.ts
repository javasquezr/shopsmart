import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$: Observable<Product[]> = this.productsSubject.asObservable();

  // Mock de productos
  private mockProducts: Product[] = [
    {
      id: '1',
      name: 'Laptop Dell XPS 13',
      description: 'Laptop ultradelgada con procesador Intel i7, 16GB RAM, 512GB SSD',
      price: 1299.99,
      image: 'https://via.placeholder.com/400x300?text=Laptop',
      category: 'Electronics',
      stock: 10,
      rating: 4.5,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      name: 'iPhone 15 Pro',
      description: 'Smartphone con cámara Pro, 256GB, pantalla Super Retina XDR',
      price: 999.99,
      image: 'https://via.placeholder.com/400x300?text=iPhone',
      category: 'Electronics',
      stock: 15,
      rating: 4.8,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '3',
      name: 'Samsung 4K TV',
      description: 'Smart TV 55 pulgadas, 4K UHD, HDR, Smart Hub',
      price: 799.99,
      image: 'https://via.placeholder.com/400x300?text=TV',
      category: 'Electronics',
      stock: 8,
      rating: 4.6,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '4',
      name: 'Sony Headphones',
      description: 'Auriculares inalámbricos con cancelación de ruido activa',
      price: 299.99,
      image: 'https://via.placeholder.com/400x300?text=Headphones',
      category: 'Electronics',
      stock: 20,
      rating: 4.7,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '5',
      name: 'Apple Watch Series 9',
      description: 'Smartwatch con GPS, monitor de salud, pantalla Always-On',
      price: 399.99,
      image: 'https://via.placeholder.com/400x300?text=Watch',
      category: 'Electronics',
      stock: 12,
      rating: 4.9,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '6',
      name: 'Canon EOS R5',
      description: 'Cámara mirrorless full-frame, 45MP, grabación 8K',
      price: 3899.99,
      image: 'https://via.placeholder.com/400x300?text=Camera',
      category: 'Electronics',
      stock: 5,
      rating: 4.8,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  constructor() {
    this.loadProducts();
  }

  /**
   * Cargar productos
   */
  private loadProducts(): void {
    const stored = localStorage.getItem('shopsmart_products');
    if (stored) {
      try {
        const products = JSON.parse(stored);
        const productsWithDates = products.map((p: any) => ({
          ...p,
          createdAt: new Date(p.createdAt),
          updatedAt: new Date(p.updatedAt)
        }));
        this.productsSubject.next(productsWithDates);
      } catch (error) {
        this.productsSubject.next(this.mockProducts);
      }
    } else {
      this.productsSubject.next(this.mockProducts);
      this.saveProducts(this.mockProducts);
    }
  }

  /**
   * Guardar productos
   */
  private saveProducts(products: Product[]): void {
    localStorage.setItem('shopsmart_products', JSON.stringify(products));
  }

  /**
   * Obtener todos los productos
   */
  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  /**
   * Obtener producto por ID
   */
  getProductById(id: string): Product | undefined {
    return this.productsSubject.value.find(p => p.id === id);
  }

  /**
   * Crear producto
   */
  createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const newProduct: Product = {
      ...product,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const current = this.productsSubject.value;
    const updated = [...current, newProduct];
    this.productsSubject.next(updated);
    this.saveProducts(updated);
    return newProduct;
  }

  /**
   * Actualizar producto
   */
  updateProduct(id: string, updates: Partial<Product>): Product | null {
    const current = this.productsSubject.value;
    const index = current.findIndex(p => p.id === id);
    
    if (index === -1) {
      return null;
    }

    const updated: Product = {
      ...current[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const newProducts = [...current];
    newProducts[index] = updated;
    this.productsSubject.next(newProducts);
    this.saveProducts(newProducts);
    return updated;
  }

  /**
   * Eliminar producto
   */
  deleteProduct(id: string): boolean {
    const current = this.productsSubject.value;
    const filtered = current.filter(p => p.id !== id);
    this.productsSubject.next(filtered);
    this.saveProducts(filtered);
    return filtered.length < current.length;
  }

  /**
   * Buscar productos
   */
  searchProducts(query: string): Product[] {
    const search = query.toLowerCase();
    return this.productsSubject.value.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search)
    );
  }

  /**
   * Filtrar por categoría
   */
  getProductsByCategory(category: string): Product[] {
    return this.productsSubject.value.filter(p => p.category === category);
  }

  /**
   * Generar ID único
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

