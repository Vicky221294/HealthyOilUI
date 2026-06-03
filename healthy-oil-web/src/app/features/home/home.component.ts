import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { OilService } from '../../core/oil.service';
import { Oil } from '../../core/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, FormsModule, NgFor, NgIf, RouterLink],
  template: `
    <main class="page">
      <section class="hero">
        <div>
          <p class="eyebrow">Cold pressed oils for everyday homes</p>
          <h1 class="page-title">Healthy Oil</h1>
          <p class="hero-copy">Browse natural cooking oils, understand their benefits, and place a simple cash-on-delivery order.</p>
        </div>
        <div class="hero-panel">
          <strong>Fresh catalog</strong>
          <span>Seeded products from the backend API</span>
        </div>
      </section>

      <section>
        <h2 class="section-title">Oil Catalog</h2>
        <p class="muted" *ngIf="addedMessage">{{ addedMessage }}</p>
        <div class="catalog" *ngIf="oils$ | async as oils; else loading">
          <article class="oil-card" *ngFor="let oil of oils">
            <div class="oil-image">
              <span>{{ oil.name.charAt(0) }}</span>
            </div>
            <div class="oil-body">
              <a class="oil-title" [routerLink]="['/oils', oil.slug]">{{ oil.name }}</a>
              <p>{{ oil.description }}</p>
              <p class="benefit" *ngIf="oil.healthInfos.length">{{ oil.healthInfos[0].benefitTitle }}</p>
              <div class="buy-row">
                <strong>{{ oil.price | currency: oil.currency : 'symbol-narrow' }}</strong>
                <span>{{ oil.stockQuantity }} in stock</span>
              </div>
              <div class="cart-row">
                <input type="number" min="1" [max]="oil.stockQuantity" [(ngModel)]="quantities[oil.id]">
                <button class="button" type="button" (click)="addToCart(oil)">Add</button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <ng-template #loading>
        <p class="notice">Loading oils from the API...</p>
      </ng-template>
    </main>
  `,
  styles: [`
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 28px;
      align-items: end;
      padding: 48px 0 36px;
    }

    .eyebrow {
      margin: 0 0 10px;
      color: var(--color-brand);
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0;
    }

    .hero-copy {
      max-width: 680px;
      color: var(--color-muted);
      font-size: 1.15rem;
      line-height: 1.6;
    }

    .hero-panel {
      display: grid;
      gap: 8px;
      padding: 22px;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
      box-shadow: var(--shadow-soft);
    }

    .catalog {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 18px;
    }

    .oil-card {
      overflow: hidden;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
      box-shadow: var(--shadow-soft);
    }

    .oil-image {
      display: grid;
      place-items: center;
      min-height: 150px;
      background: linear-gradient(135deg, #e9f4ea, #fff7df);
      color: var(--color-brand-dark);
      font-size: 3rem;
      font-weight: 900;
    }

    .oil-body {
      display: grid;
      gap: 12px;
      padding: 18px;
    }

    .oil-title {
      font-size: 1.1rem;
      font-weight: 900;
      color: var(--color-brand-dark);
    }

    .oil-body p {
      margin: 0;
      color: var(--color-muted);
      line-height: 1.5;
    }

    .benefit {
      color: var(--color-brand-dark) !important;
      font-weight: 700;
    }

    .buy-row,
    .cart-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .buy-row span {
      color: var(--color-muted);
      font-size: 0.9rem;
    }

    .cart-row input {
      width: 84px;
      min-height: 42px;
      border: 1px solid var(--color-line);
      border-radius: 6px;
      padding: 8px;
    }

    @media (max-width: 760px) {
      .hero {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent {
  readonly oils$: Observable<Oil[]> = this.oilService.listOils();
  readonly quantities: Record<string, number> = {};
  addedMessage = '';

  constructor(
    private readonly oilService: OilService,
    private readonly cartService: CartService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  addToCart(oil: Oil): void {
    if (!this.auth.isLoggedIn) {
      this.router.navigateByUrl('/login');
      return;
    }

    const quantity = this.quantities[oil.id] || 1;
    this.cartService.addItem(oil.id, quantity).subscribe({
      next: () => this.addedMessage = `${oil.name} added to cart.`,
      error: () => this.addedMessage = 'Could not add item to cart.'
    });
  }
}

