import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthService } from './auth.service';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { DoctorsComponent } from './pages/doctors/doctors.component';
import { BookComponent } from './pages/book/book.component';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { LoginComponent } from './pages/login/login.component';
import { ClinicsComponent } from './pages/clinics/clinics.component';

const requireAuth: CanActivateFn = () => {
  const auth = inject(AuthService);
  if (auth.user) return true;
  return inject(Router).createUrlTree(['/login']);
};

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Sign in - CarePoint Clinic' },
  { path: '', component: DashboardComponent, canActivate: [requireAuth], title: 'Dashboard - CarePoint Clinic' },
  { path: 'clinics', component: ClinicsComponent, canActivate: [requireAuth], title: 'Clinics - CarePoint Clinic' },
  { path: 'doctors', component: DoctorsComponent, canActivate: [requireAuth], title: 'Doctors - CarePoint Clinic' },
  { path: 'book', component: BookComponent, canActivate: [requireAuth], title: 'Book Appointment - CarePoint Clinic' },
  { path: 'book/:doctorId', component: BookComponent, canActivate: [requireAuth], title: 'Book Appointment - CarePoint Clinic' },
  { path: 'appointments', component: AppointmentsComponent, canActivate: [requireAuth], title: 'Appointments - CarePoint Clinic' },
  { path: '**', redirectTo: '' },
];
