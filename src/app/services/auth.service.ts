import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {
    this.loadUser();
  }

  /**
   * Cargar usuario desde LocalStorage
   */
  private loadUser(): void {
    const stored = localStorage.getItem('shopsmart_user');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error al cargar usuario:', error);
      }
    }
  }

  /**
   * Guardar usuario
   */
  private saveUser(user: User | null): void {
    if (user) {
      localStorage.setItem('shopsmart_user', JSON.stringify(user));
      this.currentUserSubject.next(user);
    } else {
      localStorage.removeItem('shopsmart_user');
      this.currentUserSubject.next(null);
    }
  }

  /**
   * Login (mock)
   */
  login(email: string, password: string): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        // Simulación de login
        const user: User = {
          id: '1',
          email: email,
          name: email.split('@')[0],
          role: email === 'admin@shopsmart.com' ? 'admin' : 'user',
          token: this.generateToken()
        };
        this.saveUser(user);
        observer.next(user);
        observer.complete();
      }, 500);
    });
  }

  /**
   * Registro (mock)
   */
  register(email: string, password: string, name: string): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        const user: User = {
          id: this.generateId(),
          email: email,
          name: name,
          role: 'user',
          token: this.generateToken()
        };
        this.saveUser(user);
        observer.next(user);
        observer.complete();
      }, 500);
    });
  }

  /**
   * Logout
   */
  logout(): void {
    this.saveUser(null);
  }

  /**
   * Obtener usuario actual
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  /**
   * Verificar si es admin
   */
  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'admin';
  }

  /**
   * Generar token JWT mock
   */
  private generateToken(): string {
    return 'mock_jwt_token_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Generar ID único
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

