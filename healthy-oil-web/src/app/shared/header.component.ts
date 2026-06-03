import { AsyncPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [AsyncPipe, NgIf, RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <a routerLink="/" class="brand">Healthy Oil</a>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Catalog</a>
        <a routerLink="/cart" routerLinkActive="active">Cart</a>
        <a routerLink="/orders" routerLinkActive="active">Orders</a>
        <a routerLink="/profile" routerLinkActive="active">Profile</a>
      </nav>
      <div class="actions" *ngIf="auth.user$ | async as user; else signedOut">
        <span>{{ user.firstName }}</span>
        <button class="button secondary" type="button" (click)="logout()">Logout</button>
      </div>
      <ng-template #signedOut>
        <div class="actions">
          <a class="button secondary" routerLink="/login">Login</a>
          <a class="button" routerLink="/register">Register</a>
        </div>
      </ng-template>
    </header>
  `,
  styles: [`
    .site-header {
      position: sticky;
      top: 0;
      z-index: 10;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 24px;
      align-items: center;
      min-height: 72px;
      padding: 0 max(24px, calc((100vw - 1180px) / 2));
      border-bottom: 1px solid var(--color-line);
      background: rgba(251, 252, 248, 0.94);
      backdrop-filter: blur(16px);
    }

    .brand {
      font-weight: 900;
      font-size: 1.2rem;
      color: var(--color-brand-dark);
    }

    nav {
      display: flex;
      gap: 14px;
      color: var(--color-muted);
      font-weight: 700;
    }

    nav a.active,
    nav a:hover {
      color: var(--color-brand-dark);
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
    }

    @media (max-width: 760px) {
      .site-header {
        grid-template-columns: 1fr;
        padding: 16px;
      }

      nav,
      .actions {
        flex-wrap: wrap;
      }
    }
  `]
})
export class HeaderComponent {
  constructor(public readonly auth: AuthService, private readonly router: Router) {}

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}

