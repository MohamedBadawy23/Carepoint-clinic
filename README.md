# CarePoint Clinic — Doctor Appointment System

Full-stack appointment booking system: patients book visits with doctors, reception sees a live dashboard.

- **Backend:** ASP.NET Core 8 Web API (`Clinic.Api`) — C#, Entity Framework Core
- **Frontend:** Angular 18 (`clinic-frontend`) — standalone components, animations, responsive

## What is inside

| Piece | What it does |
| --- | --- |
| `POST /api/auth/register` · `POST /api/auth/login` · `POST /api/auth/logout` · `GET /api/auth/me` | Demo authentication (SHA-256 hashed passwords, bearer tokens). Demo account: demo@carepoint.com / 123456 |
| `GET /api/clinics` | Clinic branches with coordinates and their departments |
| `GET /api/doctors/departments` | Departments (specialties) with doctor counts |
| `GET /api/doctors` | List doctors, specialties, fees, ratings, daily slots |
| `GET /api/doctors/{id}/booked-slots?date=` | Slots already taken, so the UI greys them out |
| `GET /api/appointments` | All appointments, filterable by status |
| `POST /api/appointments` | Book a visit (rejects double-booking with 409) |
| `POST /api/appointments/{id}/cancel` · `/complete` | Change status |
| `GET /api/stats/dashboard` | Counters, 7-day chart data, next appointments |

Frontend pages: **Sign in / Register** (animated, route-guarded app), **Dashboard** (stats, weekly chart, calendar strip, next appointments),
**Clinics** (browser geolocation, branches sorted by distance, book at a branch),
**Doctors**, **Book Visit** (5-step animated wizard: department → doctor → day → time → patient details → confirmation),
**Appointments** (filter, complete, cancel), **Sign out** from the sidebar.

## Run it

You need the [.NET 8 SDK](https://dotnet.microsoft.com/download) and [Node.js 20+](https://nodejs.org).

```bash
# 1. Backend (terminal 1) — http://localhost:5080, API docs at http://localhost:5080/swagger
cd Clinic.Api
dotnet restore
dotnet run

# 2. Frontend (terminal 2) — http://localhost:4200
cd clinic-frontend
npm install
npx ng serve
```

Open http://localhost:4200.

## Notes and honest limits

- The database is **EF Core InMemory**: it seeds demo doctors, 5 Cairo clinic branches, patients and ~40 appointments on start,
  and **everything resets when the backend restarts**. For real use, swap `UseInMemoryDatabase` in
  `Program.cs` for `UseSqlServer` (or PostgreSQL) and add migrations.
- If the frontend cannot reach the backend, it falls back to a built-in browser mock so the UI
  always opens. Real data requires the API running.
- Authentication is **demo-grade**: hashed passwords in memory, opaque bearer tokens that die with the
  process. Swap `AuthService` for ASP.NET Core Identity or JWT before real deployment.
- Clinic coordinates are sample Cairo locations for distance sorting; replace with real branches.
- The API URL is in `clinic-frontend/src/app/api.service.ts` (`base`). CORS is open for development;
  restrict it before production.
- Animations respect the visitor's "reduce motion" system setting.
- The UI is in English; all text is in the component templates and easy to translate to Arabic.

## Arabic quick start — تشغيل سريع

1. ثبّت .NET 8 SDK و Node.js.
2. شغّل الباك إند: `cd Clinic.Api` ثم `dotnet run`
3. شغّل الفرونت إند: `cd clinic-frontend` ثم `npm install` ثم `npx ng serve`
4. افتح http://localhost:4200

البيانات الحالية تجريبية وبتتمسح مع كل إعادة تشغيل للباك إند — لازم قاعدة بيانات حقيقية للنسخة النهائية.
