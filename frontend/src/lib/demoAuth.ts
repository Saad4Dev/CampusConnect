import type { UserProfile } from '../types'

export interface DemoAccount { role: string; email: string; password: string; user: UserProfile }

const department = 'General Studies'

export const demoAccounts: DemoAccount[] = [
  { role: 'Student', email: 'student@example.edu', password: 'student123', user: { id: 101, fullName: 'Sample Student', email: 'student@example.edu', role: 'STUDENT', department, yearOfStudy: 'Year 1', division: 'A', phoneNumber: null } },
  { role: 'Faculty', email: 'faculty@example.edu', password: 'faculty123', user: { id: 201, fullName: 'Sample Faculty', email: 'faculty@example.edu', role: 'FACULTY', department, yearOfStudy: null, division: null, phoneNumber: null } },
  { role: 'Administrator', email: 'admin@example.edu', password: 'admin123', user: { id: 301, fullName: 'Administrator', email: 'admin@example.edu', role: 'ADMIN', department, yearOfStudy: null, division: null, phoneNumber: null } },
  { role: 'Department lead', email: 'lead@example.edu', password: 'lead123', user: { id: 401, fullName: 'Department Lead', email: 'lead@example.edu', role: 'HOD', department, yearOfStudy: null, division: null, phoneNumber: null } },
]
