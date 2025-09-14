import { LucideProps } from "lucide-react";
import React from "react";

export interface NavItem {
  to: string;
  text: string;
  icon: React.ComponentType<LucideProps>;
}

export interface Student {
  documentNumber: string;
  studentCode: string;
  paternalLastName: string;
  maternalLastName: string;
  names: string;
  fullName: string;
  gender: 'Hombre' | 'Mujer';
  birthDate: string;
  grade: string;
  section: string;
  avatarUrl: string;
  tutorIds: string[];
  enrollmentStatus: 'Matriculado' | 'Trasladado' | 'Retirado';
}

export interface Staff {
  dni: string;
  name: string;
  area: string;
  role: string;
  avatarUrl: string;
  category: 'Docente' | 'Administrativo' | 'Apoyo' | 'Director';
  phone?: string;
  email?: string;
}

export interface ParentTutor {
  dni: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl:string;
  relation: string;
}

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  timestamp: string;
  status: 'presente' | 'tarde' | 'ausente';
  synced: boolean;
}

export interface Notification {
  id: number;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: {
    label: string;
    path: string;
  };
}

export type PermissionModuleKey =
  | 'estudiantes'
  | 'docentes'
  | 'administrativos'
  | 'padres'
  | 'academico'
  | 'asistencia'
  | 'comunicaciones'
  | 'reportes';

export interface Permissions {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export interface PermissionModule {
  key: PermissionModuleKey;
  label: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Record<PermissionModuleKey, Permissions>;
}

export interface Vacancy {
    grade: string;
    total: number;
    enrolled: number;
}

export interface AcademicPeriod {
    id: string;
    year: number;
    levels: string[];
    vacancies: Vacancy[];
    status: 'Publicado' | 'Cerrado' | 'Borrador';
}

export interface Competency {
    id: string;
    name: string;
    description: string;
}

export interface CalendarEvent {
  date: string; // YYYY-MM-DD
  title: string;
  color: 'amber' | 'rose' | 'sky' | 'indigo';
}

export interface Task {
  id: number;
  text: string;
  status: 'pending' | 'completed';
  user: string;
}

export interface Course {
  id: string;
  name: string;
  area: string;
  grade: string;
  section: string;
  teacherId: string; // DNI of the teacher
}

export interface Grade {
  studentId: string;
  courseId: string;
  competencyId: string;
  period: 'Bimestre I' | 'Bimestre II' | 'Bimestre III' | 'Bimestre IV';
  score: number | null;
}