
export interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: string; 
  type: 'positive' | 'negative' | 'neutral';
  icon: string;
  categoryColor: string;
}

export interface ChartData {
  name: string;
  studentScore: number;
  classAverage: number;
}

export interface GradeItem {
  id: number | string;
  title: string;
  date: string;
  score: number;
  coef: number;
  maxScore?: number;
  classAvg: number;
  type?: 'grade' | 'plus' | 'minus';
  points?: number;
  isBonus?: boolean;
}

export interface AnalyticsData {
  name: string;
  value: number;
  average: number; 
  fill: string;
  grades?: GradeItem[];
}

export interface AttendanceRecord {
  id: string;
  date: string;
  type: 'absent' | 'late';
  hours: number;
  justified?: boolean;
  subject?: string; // Nouveau champ
  timeSlot?: string; // Nouveau champ
}

export interface TrimesterData {
  subjects: AnalyticsData[];
  average?: number;
}

export interface Student {
  id: string;
  name: string;
  class: string;
  photoUrl: string;
  studentId: string; 
  parentPhone?: string; 
  parentEmail?: string;
  studentPhone?: string; 
  birthDate: string;
  birthPlace?: string;
  gender?: 'M' | 'F';
  nationality?: string;
  country?: string;
  absences: number; 
  assignedStatus?: 'affecte' | 'non_affecte'; // Statut d'affectation (Affecté / Non affecté)
  attendanceHistory: AttendanceRecord[]; // New field
  performance: ChartData[];
  subjects: AnalyticsData[];
  trimesters?: Record<string, TrimesterData>;
  activities: Transaction[];
}

export interface Teacher {
  id: number | string;
  name: string;
  gender?: 'M' | 'F';
  subject: string;
  photo: string;
  email: string;
  phone?: string;
  assignedClasses?: string[];
  isPrincipal?: boolean;
  principalClasses?: string[];
  scheduleData?: any[];
}

export interface ClassItem {
  id: number;
  name: string;
  code: string;
  students: number;
  time: string;
  color: string;
}

export interface ScheduleEvent {
  id: string;
  classId: number | string;
  dayIndex: number; 
  startHour: number; 
  duration: number; 
  subject: string;
  room: string;
  teacher: string;
  color: string;
}

// Nouvelles interfaces pour l'authentification avec NIVEAUX
export type UserRole = 'student' | 'parent' | 'educator' | 'teacher' | 'cashier' | 'director' | 'admin';

export interface User {
  id: number | string;
  name: string;
  role: UserRole;
  accessLevel: number; // 1 à 5
  pinCode: string; 
  photo?: string;
  faceIdEnabled?: boolean;
  subject?: string; 
  email?: string;
  assignedClasses?: string[];
  // student/parent specific fields
  matricule?: string;
  birthDate?: string;
  birthPlace?: string;
  gender?: 'M' | 'F';
  assignedClass?: string;
  assignedStatus?: string;
  parentPhone?: string;
  studentPhone?: string;
}
