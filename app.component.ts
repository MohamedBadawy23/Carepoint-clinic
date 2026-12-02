import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <router-outlet *ngIf="!(auth.user$ | async)" />
    <div class="shell" *ngIf="auth.user$ | async as user">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">+</div>
          <span class="brand-name">CarePoint</span>
        </div>
        <nav>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-item">
            <svg viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
            <span>Dashboard</span>
          </a>
          <a routerLink="/clinics" routerLinkActive="active" class="nav-item">
            <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>
            <span>Clinics</span>
          </a>
          <a routerLink="/doctors" routerLinkActive="active" class="nav-item">
            <svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z"/></svg>
            <span>Doctors</span>
          </a>
          <a routerLink="/book" routerLinkActive="active" class="nav-item">
            <svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM11 13h2v3h3v2h-3v-3H8v-2h3v-3z"/></svg>
            <span>Book Visit</span>
          </a>
          <a routerLink="/appointments" routerLinkActive="active" class="nav-item">
            <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
            <span>Appointments</span>
          </a>
        </nav>
        <div class="sidebar-user">
          <div class="user-avatar">{{ initials(user.fullName) }}</div>
          <div class="user-info">
            <strong>{{ user.fullName }}</strong>
            <button class="logout" (click)="logout()">
              <svg viewBox="0 0 24 24"><path d="M16 13v-2H7V8l-5 4 5 4v-3h9zM20 3H10v2h10v14H10v2h10a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" transform="scale(-1,1) translate(-24,0)"/></svg>
              Sign out
            </button>
          </div>
        </div>
      </aside>
      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .shell { display: flex; min-height: 100vh; }
    .sidebar {
      width: 232px; flex-shrink: 0; background: linear-gradient(180deg, #2b2753 0%, #1f1c3d 100%);
      color: #cfd0ea; display: flex; flex-direction: column; padding: 22px 14px;
      position: sticky; top: 0; height: 100vh;
    }
    .brand { display: flex; align-items: center; gap: 10px; padding: 4px 10px 22px; }
    .brand-mark {
      width: 36px; height: 36px; border-radius: 12px; display: grid; place-items: center;
      background: linear-gradient(135deg, #7c6cf0, #5a8bff); color: #fff;
      font-size: 22px; font-weight: 800; box-shadow: 0 6px 16px rgba(124,108,240,.45);
      animation: bob 3.2s ease-in-out infinite;
    }
    @keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
    .brand-name { font-weight: 700; font-size: 17px; color: #fff; letter-spacing: .3px; }
    nav { display: flex; flex-direction: column; gap: 6px; }
    .nav-item {
      display: flex; align-items: center; gap: 12px; padding: 11px 14px; border-radius: 12px;
      color: #b9badb; text-decoration: none; font-size: 14.5px; font-weight: 500;
      transition: background .2s, color .2s, transform .2s;
    }
    .nav-item svg { width: 19px; height: 19px; fill: currentColor; transition: transform .25s; }
    .nav-item:hover { background: rgba(255,255,255,.07); color: #fff; transform: translateX(3px); }
    .nav-item:hover svg { transform: scale(1.15); }
    .nav-item.active {
      background: linear-gradient(90deg, rgba(124,108,240,.9), rgba(90,139,255,.8));
      color: #fff; box-shadow: 0 6px 18px rgba(93,110,240,.4);
    }
    .sidebar-user {
      margin-top: auto; display: flex; align-items: center; gap: 11px;
      padding: 12px 10px; border-radius: 14px; background: rgba(255,255,255,.06);
    }
    .user-avatar {
      width: 38px; height: 38px; border-radius: 12px; flex-shrink: 0;
      background: linear-gradient(135deg, #7c6cf0, #5a8bff); color: #fff;
      display: grid; place-items: center; font-weight: 800; font-size: 14px;
    }
    .user-info { min-width: 0; }
    .user-info strong { display: block; color: #fff; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .logout {
      display: inline-flex; align-items: center; gap: 5px; margin-top: 3px;
      background: none; border: 0; color: #9a9cc4; font-family: inherit; font-size: 12px;
      cursor: pointer; padding: 0; transition: color .2s;
    }
    .logout svg { width: 13px; height: 13px; fill: currentColor; }
    .logout:hover { color: #ff8a8a; }
    .content { flex: 1; padding: 28px 34px; min-width: 0; }
    @media (max-width: 860px) {
      .shell { flex-direction: column; }
      .sidebar {
        width: 100%; height: auto; position: static; flex-direction: row;
        align-items: center; padding: 10px 14px; gap: 10px;
      }
      .brand { padding: 0; } .brand-name { display: none; }
      nav { flex-direction: row; flex: 1; justify-content: space-around; }
      .nav-item span { display: none; }
      .nav-item { padding: 10px 12px; }
      .sidebar-user { margin: 0; padding: 6px 8px; background: none; }
      .user-info strong { display: none; }
      .logout { font-size: 0; } .logout svg { width: 18px; height: 18px; }
      .content { padding: 18px 16px; }
    }
  `]
})
export class AppComponent {
  constructor(public auth: AuthService, private api: ApiService, private router: Router) {}

  logout() {
    this.api.logout().subscribe({ next: () => {}, error: () => {} });
    this.auth.clear();
    this.router.navigateByUrl('/login');
  }

  initials(name: string): string {
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}
