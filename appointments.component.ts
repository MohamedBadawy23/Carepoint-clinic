import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../api.service';
import { Appointment } from '../../models';
import { fadeSlide, listStagger } from '../../animations';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule],
  animations: [listStagger, fadeSlide],
  template: `
    <h1 class="page-title">Appointments</h1>
    <p class="page-sub">Every visit, past and upcoming</p>

    <div class="filters">
      <button class="filter" *ngFor="let f of filters" [class.on]="filter === f" (click)="setFilter(f)">
        {{ f }}
      </button>
    </div>

    <div class="list" @listStagger>
      <div class="card row" *ngFor="let a of appointments" @fadeSlide [class.dim]="a.status === 'Cancelled'">
        <span class="avatar" [style.background]="a.doctor.avatarColor">{{ initials(a.patientName) }}</span>
        <div class="row-main">
          <strong>{{ a.patientName }}</strong>
          <small>{{ a.reason }} · {{ a.phone }}</small>
        </div>
        <div class="row-doc">
          <strong>{{ a.doctor.name }}</strong>
          <small>{{ a.doctor.specialty }}</small>
        </div>
        <div class="row-when">
          <strong>{{ a.date }}</strong>
          <small>{{ a.timeSlot }}</small>
        </div>
        <span class="badge" [class]="'badge ' + a.status">{{ a.status }}</span>
        <div class="row-actions" *ngIf="a.status === 'Upcoming'">
          <button class="mini done" (click)="complete(a)" title="Mark completed">✓</button>
          <button class="mini cancel" (click)="cancel(a)" title="Cancel">✕</button>
        </div>
      </div>
      <p class="empty" *ngIf="!appointments.length">No appointments in this view.</p>
    </div>
  `,
  styles: [`
    .filters { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
    .filter {
      border: 0; background: #e9e7f6; color: var(--muted); font-family: inherit;
      padding: 9px 18px; border-radius: 999px; font-weight: 700; font-size: 13px; cursor: pointer;
      transition: all .2s;
    }
    .filter:hover { transform: translateY(-2px); }
    .filter.on { background: linear-gradient(90deg, var(--primary), var(--primary-2)); color: #fff; box-shadow: 0 6px 16px rgba(108,92,231,.35); }
    .list { display: flex; flex-direction: column; gap: 12px; }
    .row { display: flex; align-items: center; gap: 16px; padding: 15px 20px; flex-wrap: wrap; }
    .row.dim { opacity: .55; }
    .avatar { width: 40px; height: 40px; border-radius: 12px; color: #fff; font-weight: 800; font-size: 13px; display: grid; place-items: center; flex-shrink: 0; }
    .row-main { flex: 1.4; min-width: 150px; }
    .row-doc { flex: 1.2; min-width: 140px; }
    .row-when { min-width: 100px; }
    .row small { display: block; color: var(--muted); font-size: 12px; }
    .row-actions { display: flex; gap: 8px; }
    .mini {
      width: 34px; height: 34px; border-radius: 10px; border: 0; cursor: pointer;
      font-size: 15px; font-weight: 800; transition: transform .18s, filter .18s;
    }
    .mini:hover { transform: scale(1.12); }
    .mini.done { background: #e2faf1; color: #0aa96f; }
    .mini.cancel { background: #ffe8e8; color: #d84a4a; }
    .empty { color: var(--muted); text-align: center; padding: 40px; }
  `]
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  filters = ['All', 'Upcoming', 'Completed', 'Cancelled'];
  filter = 'All';

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  setFilter(f: string) { this.filter = f; this.load(); }

  load() {
    this.api.getAppointments(this.filter === 'All' ? undefined : this.filter)
      .subscribe(a => this.appointments = a);
  }

  cancel(a: Appointment) { this.api.cancel(a.id).subscribe(() => this.load()); }
  complete(a: Appointment) { this.api.complete(a.id).subscribe(() => this.load()); }

  initials(name: string): string {
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}
