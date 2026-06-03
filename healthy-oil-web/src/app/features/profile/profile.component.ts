import { AsyncPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  template: `
    <main class="page">
      <h1 class="page-title">Profile</h1>
      <section class="profile" *ngIf="auth.user$ | async as user">
        <p><strong>Name:</strong> {{ user.firstName }} {{ user.lastName }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Phone:</strong> {{ user.phone || 'Not added' }}</p>
        <p><strong>Role:</strong> {{ user.role }}</p>
      </section>
    </main>
  `,
  styles: [`
    .profile {
      max-width: 560px;
      padding: 18px;
      border: 1px solid var(--color-line);
      border-radius: 8px;
      background: var(--color-panel);
    }
  `]
})
export class ProfileComponent {
  constructor(public readonly auth: AuthService) {}
}

