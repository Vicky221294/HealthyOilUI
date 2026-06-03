import { CurrencyPipe, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { CheckoutService } from '../../core/checkout.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CurrencyPipe, NgIf, ReactiveFormsModule],
  template: `
    <main class="page">
      <h1 class="page-title">Checkout</h1>
      <form class="form-grid" [formGroup]="form" (ngSubmit)="submit()">
        <div class="field">
          <label>Name</label>
          <input formControlName="shippingName">
        </div>
        <div class="field">
          <label>Phone</label>
          <input formControlName="shippingPhone">
        </div>
        <div class="field">
          <label>Address line 1</label>
          <input formControlName="shippingAddressLine1">
        </div>
        <div class="field">
          <label>Address line 2</label>
          <input formControlName="shippingAddressLine2">
        </div>
        <div class="field">
          <label>City</label>
          <input formControlName="shippingCity">
        </div>
        <div class="field">
          <label>State</label>
          <input formControlName="shippingState">
        </div>
        <div class="field">
          <label>Postal code</label>
          <input formControlName="shippingPostalCode">
        </div>
        <div class="field">
          <label>Country</label>
          <input formControlName="shippingCountry">
        </div>
        <p class="notice" *ngIf="cart.cart$ | async as currentCart">
          Cart subtotal: {{ currentCart.subtotal | currency:'INR':'symbol-narrow' }}
        </p>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="button" type="submit" [disabled]="form.invalid">Confirm order</button>
      </form>
    </main>
  `
})
export class CheckoutComponent implements OnInit {
  error = '';
  readonly form = this.fb.nonNullable.group({
    shippingName: ['', Validators.required],
    shippingPhone: ['', Validators.required],
    shippingAddressLine1: ['', Validators.required],
    shippingAddressLine2: [''],
    shippingCity: ['', Validators.required],
    shippingState: ['', Validators.required],
    shippingPostalCode: ['', Validators.required],
    shippingCountry: ['India', Validators.required],
    paymentMode: ['COD']
  });

  constructor(
    private readonly fb: FormBuilder,
    public readonly cart: CartService,
    private readonly checkout: CheckoutService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.cart.loadCart().subscribe();
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.checkout.checkout(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl('/orders'),
      error: () => this.error = 'Checkout failed. Please review your cart and shipping details.'
    });
  }
}

