import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule, RouterLink],
  template: `
    <main class="page auth-page">
      <h1 class="page-title">Register</h1>
      <p class="muted">Create your Healthy Oil customer account.</p>
      <form class="form-grid" [formGroup]="form" (ngSubmit)="submit()">
        <div class="field">
          <label>First name</label>
          <input formControlName="firstName">
        </div>
        <div class="field">
          <label>Last name</label>
          <input formControlName="lastName">
        </div>
        <div class="field">
          <label>Phone</label>
          <input formControlName="phone">
        </div>
        <div class="field">
          <label>Email</label>
          <input type="email" formControlName="email">
        </div>
        <div class="field">
          <label>Password</label>
          <input type="password" formControlName="password">
        </div>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="button" type="submit" [disabled]="form.invalid">Create account</button>
      </form>
      <p class="muted">Already registered? <a routerLink="/login">Login</a>.</p>
    </main>
  `
})
export class RegisterComponent {
  error = '';
  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    phone: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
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

    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl('/cart'),
      error: () => this.error = 'Registration failed. This email may already be registered.'
    });
  }
}

