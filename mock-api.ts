import { Appointment, AuthResponse, BookRequest, Clinic, DashboardStats, Department, Doctor } from './models';

/* In-browser replica of the .NET API. Used only when the backend is unreachable. */
export class MockApi {
  private slots = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30',
                   '13:00','16:00','16:30','17:00','17:30','18:00','18:30','19:00'];

  private clinics: Clinic[] = [
    { id: 1, name: 'CarePoint Nasr City',   area: 'Nasr City',   lat: 30.0444, lng: 31.3467, departments: ['Cardiology', 'Dermatology'] },
    { id: 2, name: 'CarePoint Maadi',       area: 'Maadi',       lat: 29.9602, lng: 31.2569, departments: ['Neurology', 'Pediatrics'] },
    { id: 3, name: 'CarePoint Heliopolis',  area: 'Heliopolis',  lat: 30.0911, lng: 31.3222, departments: ['Internal Medicine', 'Orthopedics'] },
    { id: 4, name: 'CarePoint Downtown',    area: 'Downtown',    lat: 30.0488, lng: 31.2385, departments: ['Dentistry'] },
    { id: 5, name: 'CarePoint 6th October', area: '6th October', lat: 29.9527, lng: 30.9219, departments: ['Ophthalmology'] },
  ];

  private doctors: Doctor[] = [
    { id: 1, clinicId: 1, clinicName: 'CarePoint Nasr City', name: 'Dr. Sara Ahmed',    specialty: 'Cardiology',  avatarColor: '#6c5ce7', yearsExperience: 12, rating: 4.9, consultationFee: 400, availableSlots: this.slots },
    { id: 2, clinicId: 1, clinicName: 'CarePoint Nasr City', name: 'Dr. Omar Hassan',   specialty: 'Dermatology', avatarColor: '#00b894', yearsExperience: 8,  rating: 4.7, consultationFee: 300, availableSlots: this.slots },
    { id: 3, clinicId: 2, clinicName: 'CarePoint Maadi',     name: 'Dr. Mona Khaled',   specialty: 'Pediatrics',  avatarColor: '#e17055', yearsExperience: 10, rating: 4.8, consultationFee: 350, availableSlots: this.slots },
    { id: 4, clinicId: 3, clinicName: 'CarePoint Heliopolis', name: 'Dr. Youssef Nader', specialty: 'Orthopedics', avatarColor: '#0984e3', yearsExperience: 15, rating: 4.6, consultationFee: 450, availableSlots: this.slots },
    { id: 5, clinicId: 2, clinicName: 'CarePoint Maadi',     name: 'Dr. Laila Samir',   specialty: 'Neurology',   avatarColor: '#d63031', yearsExperience: 14, rating: 4.9, consultationFee: 500, availableSlots: this.slots },
    { id: 6, clinicId: 4, clinicName: 'CarePoint Downtown',  name: 'Dr. Karim Fathy',   specialty: 'Dentistry',   avatarColor: '#fdcb6e', yearsExperience: 6,  rating: 4.5, consultationFee: 250, availableSlots: this.slots },
    { id: 7, clinicId: 5, clinicName: 'CarePoint 6th October', name: 'Dr. Hany Adel',   specialty: 'Ophthalmology', avatarColor: '#5f8df7', yearsExperience: 9, rating: 4.7, consultationFee: 350, availableSlots: this.slots },
    { id: 8, clinicId: 3, clinicName: 'CarePoint Heliopolis', name: 'Dr. Dina Shawky',  specialty: 'Internal Medicine', avatarColor: '#a55eea', yearsExperience: 11, rating: 4.8, consultationFee: 380, availableSlots: this.slots },
  ];

  private patients = ['Ahmed Mostafa', 'Heba Mahmoud', 'Tarek Adel', 'Nour El-Din', 'Salma Hosny'];
  private reasons = ['Check-up', 'Follow-up', 'Consultation', 'Headache', 'Skin rash', 'Back pain'];
  private appointments: Appointment[] = [];
  private nextId = 1;

  constructor() {
    const today = new Date();
    let seed = 42;
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    for (let day = -6; day <= 2; day++) {
      const count = 2 + Math.floor(rnd() * 5);
      for (let i = 0; i < count; i++) {
        const d = new Date(today); d.setDate(d.getDate() + day);
        this.appointments.push({
          id: this.nextId++,
          doctor: this.doctors[Math.floor(rnd() * this.doctors.length)],
          patientName: this.patients[Math.floor(rnd() * this.patients.length)],
          phone: '0100000000' + Math.floor(rnd() * 9),
          date: d.toISOString().slice(0, 10),
          timeSlot: this.slots[Math.floor(rnd() * this.slots.length)],
          reason: this.reasons[Math.floor(rnd() * this.reasons.length)],
          status: day < 0 ? 'Completed' : day > 0 ? 'Upcoming' : (rnd() > 0.5 ? 'Completed' : 'Upcoming'),
        });
      }
    }
  }

  getDoctors(): Doctor[] { return this.doctors; }

  getClinics(): Clinic[] { return this.clinics; }

  getDepartments(): Department[] {
    const map = new Map<string, number>();
    for (const d of this.doctors) map.set(d.specialty, (map.get(d.specialty) ?? 0) + 1);
    return [...map.entries()].map(([name, doctorCount]) => ({ name, doctorCount })).sort((a, b) => a.name.localeCompare(b.name));
  }

  login(email: string, password: string): AuthResponse {
    if (email.trim().toLowerCase() === 'demo@carepoint.com' && password === '123456')
      return { token: 'mock-token', email: 'demo@carepoint.com', fullName: 'Demo Patient' };
    throw { status: 401 };
  }

  register(email: string, fullName: string): AuthResponse {
    return { token: 'mock-token', email: email.trim().toLowerCase(), fullName };
  }

  getBookedSlots(doctorId: number, date: string): string[] {
    return this.appointments
      .filter(a => a.doctor.id === doctorId && a.date === date && a.status !== 'Cancelled')
      .map(a => a.timeSlot);
  }

  getAppointments(status?: string): Appointment[] {
    return this.appointments
      .filter(a => !status || a.status === status)
      .sort((a, b) => (a.date + a.timeSlot).localeCompare(b.date + b.timeSlot));
  }

  book(req: BookRequest): Appointment {
    const doctor = this.doctors.find(d => d.id === req.doctorId);
    if (!doctor) throw new Error('Doctor not found');
    const clash = this.appointments.some(a =>
      a.doctor.id === req.doctorId && a.date === req.date &&
      a.timeSlot === req.timeSlot && a.status !== 'Cancelled');
    if (clash) throw new Error('This slot is already booked');
    const appt: Appointment = {
      id: this.nextId++, doctor, patientName: req.patientName, phone: req.phone,
      date: req.date, timeSlot: req.timeSlot, reason: req.reason, status: 'Upcoming',
    };
    this.appointments.push(appt);
    return appt;
  }

  setStatus(id: number, status: Appointment['status']): void {
    const a = this.appointments.find(x => x.id === id);
    if (a) a.status = status;
  }

  getDashboard(): DashboardStats {
    const today = new Date().toISOString().slice(0, 10);
    const live = this.appointments.filter(a => a.status !== 'Cancelled');
    const weekly: number[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      weekly.push(live.filter(a => a.date === key).length);
    }
    return {
      totalAppointmentsToday: live.filter(a => a.date === today).length,
      upcomingAppointments: live.filter(a => a.status === 'Upcoming' && a.date >= today).length,
      completedThisWeek: live.filter(a => a.status === 'Completed').length,
      registeredPatients: new Set(live.map(a => a.phone)).size,
      weeklyChart: weekly,
      nextAppointments: live
        .filter(a => a.status === 'Upcoming' && a.date >= today)
        .sort((a, b) => (a.date + a.timeSlot).localeCompare(b.date + b.timeSlot))
        .slice(0, 8),
    };
  }
}
