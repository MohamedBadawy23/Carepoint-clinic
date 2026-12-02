import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../api.service';
import { AuthService } from '../../auth.service';
import { fadeSlide, popIn } from '../../animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  animations: [fadeSlide, popIn],
  template: `
    <div class="auth-wrap">
      <div class="auth-bg"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>

      <div class="auth-card" @fadeSlide>
        <div class="auth-brand" @popIn>
          <div class="mark">+</div>
          <h1>CarePoint Clinic</h1>
          <p>{{ mode === 'login' ? 'Welcome back. Sign in to book and manage your visits.' : 'Create your patient account in seconds.' }}</p>
        </div>

        <form (ngSubmit)="submit()" class="auth-form">
          <label *ngIf="mode === 'register'" @fadeSlide>Full name
            <input [(ngModel)]="fullName" name="fullName" required placeholder="e.g. Ahmed Mostafa">
          </label>
          <label>Email
            <input type="email" [(ngModel)]="email" name="email" required placeholder="you@example.com">
          </label>
          <label>Password
            <input type="password" [(ngModel)]="password" name="password" required minlength="6" placeholder="6+ characters">
          </label>

          <p class="error" *ngIf="error" @fadeSlide>{{ error }}</p>

          <button class="btn submit" type="submit" [disabled]="loading">
            {{ loading ? 'One moment...' : mode === 'login' ? 'Sign in' : 'Create account' }}
          </button>
        </form>

        <button class="switch" (click)="toggle()">
          {{ mode === 'login' ? 'New patient? Create an account' : 'Already registered? Sign in' }}
        </button>

        <div class="demo-hint" *ngIf="mode === 'login'">Demo account: demo&#64;carepoint.com / 123456</div>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrap {
      min-height: 100vh; display: grid; place-items: center; padding: 20px;
      background: linear-gradient(160deg, #2b2753, #1f1c3d); position: relative; overflow: hidden;
    }
    .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .5; }
    .b1 { width: 420px; height: 420px; background: #6c5ce7; top: -120px; left: -100px; animation: drift1 12s ease-in-out infinite; }
    .b2 { width: 360px; height: 360px; background: #5a8bff; bottom: -120px; right: -80px; animation: drift2 14s ease-in-out infinite; }
    .b3 { width: 220px; height: 220px; background: #2fe6a8; bottom: 20%; left: 12%; opacity: .25; animation: drift1 16s ease-in-out infinite reverse; }
    @keyframes drift1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(60px,40px) scale(1.12); } }
    @keyframes drift2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,-40px) scale(1.08); } }

    .auth-card {
      width: 100%; max-width: 400px; background: #fff; border-radius: 24px; padding: 36px 32px;
      box-shadow: 0 30px 80px rgba(0,0,0,.45); position: relative; z-index: 1;
    }
    .auth-brand { text-align: center; margin-bottom: 24px; }
    .mark {
      width: 56px; height: 56px; margin: 0 auto 14px; border-radius: 18px; display: grid; place-items: center;
      background: linear-gradient(135deg, #7c6cf0, #5a8bff); color: #fff; font-size: 30px; font-weight: 800;
      box-shadow: 0 10px 24px rgba(124,108,240,.45); animation: bob 3.2s ease-in-out infinite;
    }
    @keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
    h1 { font-size: 21px; font-weight: 800; margin-bottom: 6px; }
    .auth-brand p { color: var(--muted); font-size: 13.5px; }

    .auth-form { display: flex; flex-direction: column; gap: 14px; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; }
    .error { color: #d84a4a; font-size: 13px; font-weight: 600; }
    .submit { margin-top: 4px; padding: 14px; font-size: 15px; }

    .switch {
      display: block; margin: 16px auto 0; background: none; border: 0; cursor: pointer;
      color: var(--primary); font-family: inherit; font-size: 13.5px; font-weight: 700;
      transition: transform .18s;
    }
    .switch:hover { transform: translateY(-1px); }
    .demo-hint {
      margin-top: 16px; text-align: center; font-size: 12px; color: var(--muted);
      background: #f6f5fc; border-radius: 10px; padding: 9px;
    }
  `]
})
export class LoginComponent {
  mode: 'login' | 'register' = 'login';
  email = ''; password = ''; fullName = '';
  loading = false; error = '';

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {}

  toggle() { this.mode = this.mode === 'login' ? 'register' : 'login'; this.error = ''; }

  submit() {
    this.loading = true; this.error = '';
    const call = this.mode === 'login'
      ? this.api.login(this.email, this.password)
      : this.api.register(this.email, this.fullName, this.password);
    call.subscribe({
      next: res => { this.auth.setSession(res); this.router.navigateByUrl('/'); },
      error: e => {
        this.loading = false;
        this.error = e.status === 401 ? 'Wrong email or password.'
          : e.status === 409 ? 'This email is already registered.'
          : 'Could not reach the server. Try again.';
      }
    });
  }
}
