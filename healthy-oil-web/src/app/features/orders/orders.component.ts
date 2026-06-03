import { AsyncPipe, CurrencyPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { OrderService } from '../../core/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, DatePipe, NgFor, NgIf],
  template: `
    <main class="page">
      <h1 class="page-title">Orders</h1>
      <section *ngIf="orders$ | async as orders">
        <p class="notice" *ngIf="!orders.length">No orders yet.</p>
        <article class="order" *ngFor="let order of orders">
          <div>
            <strong>{{ order.orderNumber }}</strong>
            <p class="muted">{{ order.createdAt | date:'medium' }} · {{ order.status }}</p>
          </div>
          <strong>{{ order.total | currency:'INR':'symbol-narrow' }}</strong>
          <ul>
            <li *ngFor="let item of order.items">{{ item.quantity }} x {{ item.oilName }}</li>
          </ul>
        </article>
      </section>
    </main>
  `,
  styles: [`
    .order {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 16px;
      padding: 16px;
      margin-bottom: 12px;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
    }

    ul {
      grid-column: 1 / -1;
      margin: 0;
      padding-left: 20px;
      color: var(--color-muted);
    }
  `]
})
export class OrdersComponent {
  readonly orders$ = this.orders.listOrders();

  constructor(private readonly orders: OrderService) {}
}

