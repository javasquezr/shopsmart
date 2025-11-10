import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentUser$ = this.authService.currentUser$;
  cartItemCount$: Observable<number>;
  cartItemCount = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {
    this.cartItemCount$ = new Observable(observer => {
      this.cartService.cart$.subscribe(items => {
        observer.next(this.cartService.getItemCount());
      });
    });
  }

  ngOnInit(): void {
    this.cartItemCount$.subscribe(count => {
      this.cartItemCount = count;
    });
  }

  /**
   * Logout
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  /**
   * Verificar si es admin
   */
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}

