import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  checkoutForm: FormGroup;
  total: number = 0;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      zipCode: ['', [Validators.required]],
      paymentMethod: ['credit', [Validators.required]],
      cardNumber: ['', [Validators.required]],
      cardName: ['', [Validators.required]],
      expiryDate: ['', [Validators.required]],
      cvv: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.total = this.cartService.getTotal();
    
    const user = this.authService.getCurrentUser();
    if (user) {
      this.checkoutForm.patchValue({
        email: user.email,
        fullName: user.name
      });
    }

    // Verificar que el carrito no esté vacío
    this.cartService.cart$.subscribe(items => {
      if (items.length === 0) {
        this.router.navigate(['/cart']);
      }
    });
  }

  /**
   * Realizar pedido
   */
  onSubmit(): void {
    if (this.checkoutForm.valid) {
      this.isLoading = true;
      
      // Simulación de procesamiento
      setTimeout(() => {
        this.cartService.clearCart();
        this.isLoading = false;
        alert('¡Pedido realizado con éxito!');
        this.router.navigate(['/']);
      }, 2000);
    }
  }

  /**
   * Obtener mensaje de error
   */
  getErrorMessage(fieldName: string): string {
    const field = this.checkoutForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (field?.hasError('email')) {
      return 'Email inválido';
    }
    return '';
  }
}

