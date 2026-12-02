import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, delay, of } from 'rxjs';
import { Appointment, AuthResponse, BookRequest, Clinic, DashboardStats, Department, Doctor } from './models';
import { MockApi } from './mock-api';
import { AuthService } from './auth.service';
import { environment } from '../environments/environment';

/*
 * Talks to the .NET backend at /api. If the backend is not running
 * (for example when this build is opened as a static preview), every
 * call falls back to an in-browser mock so the UI stays fully usable.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = environment.apiUrl;
  private mock: MockApi | null = null;
  private useMock = false;

  constructor(private http: HttpClient, private auth: AuthService) {}

  private mockApi(): MockApi {
    if (!this.mock) this.mock = new MockApi();
    return this.mock;
  }

  private headers(): { headers: Record<string, string> } {
    const t = this.auth.token;
    return t ? { headers: { Authorization: `Bearer ${t}` } } : { headers: {} };
  }

  private withFallback<T>(live: Observable<T>, mock: () => Observable<T>): Observable<T> {
    if (this.useMock) return mock().pipe(delay(120));
    return live.pipe(catchError(() => {
      this.useMock = true;
      return mock().pipe(delay(120));
    }));
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.withFallback(
      this.http.post<AuthResponse>(`${this.base}/auth/login`, { email, password }),
      () => { try { return of(this.mockApi().login(email, password)); } catch (e) { throw e; } });
  }

  register(email: string, fullName: string, password: string): Observable<AuthResponse> {
    return this.withFallback(
      this.http.post<AuthResponse>(`${this.base}/auth/register`, { email, fullName, password }),
      () => of(this.mockApi().register(email, fullName)));
  }

  logout(): Observable<unknown> {
    return this.withFallback(this.http.post(`${this.base}/auth/logout`, {}, this.headers()), () => of(null));
  }

  getDoctors(): Observable<Doctor[]> {
    return this.withFallback(this.http.get<Doctor[]>(`${this.base}/doctors`),
      () => of(this.mockApi().getDoctors()));
  }

  getClinics(): Observable<Clinic[]> {
    return this.withFallback(this.http.get<Clinic[]>(`${this.base}/clinics`),
      () => of(this.mockApi().getClinics()));
  }

  getDepartments(): Observable<Department[]> {
    return this.withFallback(this.http.get<Department[]>(`${this.base}/doctors/departments`),
      () => of(this.mockApi().getDepartments()));
  }

  getBookedSlots(doctorId: number, date: string): Observable<string[]> {
    return this.withFallback(
      this.http.get<string[]>(`${this.base}/doctors/${doctorId}/booked-slots`, { params: { date } }),
      () => of(this.mockApi().getBookedSlots(doctorId, date)));
  }

  getAppointments(status?: string): Observable<Appointment[]> {
    return this.withFallback(
      this.http.get<Appointment[]>(`${this.base}/appointments`, status ? { params: { status } } : {}),
      () => of(this.mockApi().getAppointments(status)));
  }

  book(req: BookRequest): Observable<Appointment> {
    return this.withFallback(
      this.http.post<Appointment>(`${this.base}/appointments`, req),
      () => {
        try { return of(this.mockApi().book(req)); }
        catch (e: any) { throw { status: 409, message: e.message }; }
      });
  }

  cancel(id: number): Observable<void> {
    return this.withFallback(this.http.post<void>(`${this.base}/appointments/${id}/cancel`, {}),
      () => of(this.mockApi().setStatus(id, 'Cancelled')));
  }

  complete(id: number): Observable<void> {
    return this.withFallback(this.http.post<void>(`${this.base}/appointments/${id}/complete`, {}),
      () => of(this.mockApi().setStatus(id, 'Completed')));
  }

  getDashboard(): Observable<DashboardStats> {
    return this.withFallback(this.http.get<DashboardStats>(`${this.base}/stats/dashboard`),
      () => of(this.mockApi().getDashboard()));
  }
}
