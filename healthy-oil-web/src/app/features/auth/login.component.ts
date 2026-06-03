import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule, RouterLink],
  template: `
    <main class="page auth-page">
      <h1 class="page-title">Login</h1>
      <p class="muted">Access your cart, checkout, and order history.</p>
      <form class="form-grid" [formGroup]="form" (ngSubmit)="submit()">
        <div class="field">
          <label>Email</label>
          <input type="email" formControlName="email">
        </div>
        <div class="field">
          <label>Password</label>
          <input type="password" formControlName="password">
        </div>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="button" type="submit" [disabled]="form.invalid">Login</button>
      </form>
      <p class="muted">New here? <a routerLink="/register">Create an account</a>.</p>
    </main>
  `
})
export class LoginComponent {
  error = '';
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl('/cart'),
      error: () => this.error = 'Login failed. Check your email and password.'
    });
  }
}

