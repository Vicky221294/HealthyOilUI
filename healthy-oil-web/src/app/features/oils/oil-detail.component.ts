import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { OilService } from '../../core/oil.service';

@Component({
  selector: 'app-oil-detail',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf],
  template: `
    <main class="page" *ngIf="oil$ | async as oil">
      <section class="detail">
        <div class="detail-image">{{ oil.name.charAt(0) }}</div>
        <div>
          <h1 class="page-title">{{ oil.name }}</h1>
          <p class="muted">{{ oil.description }}</p>
          <p><strong>{{ oil.price | currency: oil.currency : 'symbol-narrow' }}</strong> / bottle</p>
          <p class="muted">{{ oil.stockQuantity }} bottles in stock</p>
          <button class="button" type="button" (click)="add(oil.id)">Add to cart</button>
        </div>
      </section>

      <section>
        <h2 class="section-title">Health And Usage Notes</h2>
        <article class="note" *ngFor="let info of oil.healthInfos">
          <h3>{{ info.benefitTitle }}</h3>
          <p>{{ info.benefitDescription }}</p>
          <p class="muted">{{ info.nutritionNotes }}</p>
          <p class="muted">{{ info.usageNotes }}</p>
        </article>
      </section>
    </main>
  `,
  styles: [`
    .detail {
      display: grid;
      grid-template-columns: 360px minmax(0, 1fr);
      gap: 32px;
      align-items: center;
      padding: 32px 0;
    }

    .detail-image {
      display: grid;
      place-items: center;
      min-height: 320px;
      border-radius: 8px;
      background: linear-gradient(135deg, #e9f4ea, #fff7df);
      color: var(--color-brand-dark);
      font-size: 5rem;
      font-weight: 900;
    }

    .note {
      margin-bottom: 12px;
      padding: 16px;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
    }

    @media (max-width: 760px) {
      .detail {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class OilDetailComponent {
  readonly oil$ = this.route.paramMap.pipe(
    map((params) => params.get('slug') || ''),
    switchMap((slug) => this.oilService.getOil(slug))
  );

  constructor(
    private readonly route: ActivatedRoute,
    private readonly oilService: OilService,
    private readonly cartService: CartService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  add(oilId: string): void {
    if (!this.auth.isLoggedIn) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.cartService.addItem(oilId, 1).subscribe(() => this.router.navigateByUrl('/cart'));
  }
}

