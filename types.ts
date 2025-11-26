
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  // Campos detalhados para medicamentos
  longDescription?: string;
  ingredients?: string;
  usage?: string;
  warnings?: string;
  volume?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type AppointmentType = 'presential' | 'video';
export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  type: AppointmentType;
  reason: string;
  status: AppointmentStatus;
  meetLink?: string;
  createdAt: number;
}

export interface Stats {
  total: number;
  today: number;
  presential: number;
  video: number;
  pending: number;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
  comments: Comment[];
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  source: 'web' | 'manual';
}

export interface PatientRecord {
  patientEmail: string; // Used as key
  allergies: string;
  medicalHistory: string;
  currentMedication: string;
  doctorNotes: string;
  lastUpdated: string;
}

export interface AdminProfile {
  username: string;
  password: string; // Stored locally for demo purposes
  name: string;
  role: string;
  image: string; // URL or emoji
}
