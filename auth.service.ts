import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthResponse } from './models';

const KEY = 'cp_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private subject = new BehaviorSubject<AuthResponse | null>(this.read());
  user$ = this.subject.asObservable();

  get user(): AuthResponse | null { return this.subject.value; }
  get token(): string | null { return this.subject.value?.token ?? null; }

  setSession(res: AuthResponse) {
    try { localStorage.setItem(KEY, JSON.stringify(res)); } catch {}
    this.subject.next(res);
  }

  clear() {
    try { localStorage.removeItem(KEY); } catch {}
    this.subject.next(null);
  }

  private read(): AuthResponse | null {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
  }
}
