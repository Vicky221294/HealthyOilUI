import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf, RouterLink],
  template: `
    <main class="page">
      <h1 class="page-title">Cart</h1>
      <section *ngIf="cart.cart$ | async as currentCart">
        <p class="notice" *ngIf="!currentCart.items.length">Your cart is empty.</p>
        <article class="cart-item" *ngFor="let item of currentCart.items">
          <div>
            <strong>{{ item.oilName }}</strong>
            <p class="muted">{{ item.unitPrice | currency:'INR':'symbol-narrow' }} each</p>
          </div>
          <div class="quantity">
            <button class="button secondary" type="button" (click)="update(item.id, item.quantity - 1)" [disabled]="item.quantity <= 1">-</button>
            <span>{{ item.quantity }}</span>
            <button class="button secondary" type="button" (click)="update(item.id, item.quantity + 1)">+</button>
          </div>
          <strong>{{ item.lineTotal | currency:'INR':'symbol-narrow' }}</strong>
          <button class="button danger" type="button" (click)="remove(item.id)">Remove</button>
        </article>
        <div class="summary" *ngIf="currentCart.items.length">
          <span>Subtotal</span>
          <strong>{{ currentCart.subtotal | currency:'INR':'symbol-narrow' }}</strong>
          <a class="button" routerLink="/checkout">Checkout</a>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .cart-item,
    .summary {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto auto;
      gap: 16px;
      align-items: center;
      padding: 16px;
      margin-bottom: 12px;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
    }

    .quantity {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 900;
    }

    @media (max-width: 760px) {
      .cart-item,
      .summary {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CartComponent implements OnInit {
  constructor(public readonly cart: CartService) {}

  ngOnInit(): void {
    this.cart.loadCart().subscribe();
  }

  update(itemId: string, quantity: number): void {
    if (quantity < 1) {
      return;
    }
    this.cart.updateItem(itemId, quantity).subscribe();
  }

  remove(itemId: string): void {
    this.cart.removeItem(itemId).subscribe();
  }
}

