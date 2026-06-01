import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>TaskFlow</h1>
        <p class="subtitle">Sign in to your account</p>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="username">Username</label>
            <input
              id="username"
              type="text"
              formControlName="username"
              [class.error]="hasError('username')"
            />
            <span class="error-msg" *ngIf="hasError('username')">
              Username is required
            </span>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              [class.error]="hasError('password')"
            />
            <span class="error-msg" *ngIf="hasError('password')">
              Password is required
            </span>
          </div>

          <div class="error-banner" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>

          <button type="submit" [disabled]="loginForm.invalid || loading">
            {{ loading ? 'Signing in...' : 'Sign in' }}
          </button>

          <p class="register-link">
            Don't have an account? <a routerLink="/auth/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .login-card {
      background: white;
      padding: 2.5rem;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 400px;
    }
    h1 { text-align: center; margin: 0 0 0.25rem; color: #333; }
    .subtitle { text-align: center; color: #666; margin-bottom: 2rem; }
    .form-group { margin-bottom: 1.25rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #444; }
    input {
      width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 6px;
      font-size: 1rem; box-sizing: border-box;
    }
    input.error { border-color: #e74c3c; }
    .error-msg { color: #e74c3c; font-size: 0.85rem; margin-top: 0.25rem; display: block; }
    .error-banner {
      background: #fee; color: #c33; padding: 0.75rem; border-radius: 6px;
      margin-bottom: 1rem; font-size: 0.9rem;
    }
    button {
      width: 100%; padding: 0.85rem; background: #667eea; color: white;
      border: none; border-radius: 6px; font-size: 1rem; font-weight: 500;
      cursor: pointer; transition: background 0.2s;
    }
    button:hover:not(:disabled) { background: #5568d3; }
    button:disabled { background: #ccc; cursor: not-allowed; }
    .register-link {
      text-align: center; margin-top: 1.5rem; color: #666; font-size: 0.9rem;
    }
    .register-link a { color: #667eea; text-decoration: none; font-weight: 500; }
    .register-link a:hover { text-decoration: underline; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  hasError(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Invalid credentials';
        this.loading = false;
      }
    });
  }
}
