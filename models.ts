export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  avatarColor: string;
  yearsExperience: number;
  rating: number;
  consultationFee: number;
  availableSlots: string[];
  clinicId: number;
  clinicName: string;
}

export interface Clinic {
  id: number;
  name: string;
  area: string;
  lat: number;
  lng: number;
  departments: string[];
}

export interface Department {
  name: string;
  doctorCount: number;
}

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
}

export interface Appointment {
  id: number;
  doctor: Doctor;
  patientName: string;
  phone: string;
  date: string;      // yyyy-MM-dd
  timeSlot: string;  // HH:mm
  reason: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface DashboardStats {
  totalAppointmentsToday: number;
  upcomingAppointments: number;
  completedThisWeek: number;
  registeredPatients: number;
  weeklyChart: number[];
  nextAppointments: Appointment[];
}

export interface BookRequest {
  doctorId: number;
  patientName: string;
  phone: string;
  age: number;
  gender: string;
  date: string;
  timeSlot: string;
  reason: string;
}
