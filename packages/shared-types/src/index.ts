export type StudentClass = 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type EducationBoard = 'CBSE' | 'ICSE' | 'OTHER';

export type LearningLanguage = 'en' | 'hi';

export interface StudentProfile {
  id: string;
  fullName: string;
  phoneNumber: string;
  studentClass: StudentClass;
  board: EducationBoard;
  language: LearningLanguage;
  createdAt: string;
  updatedAt: string;
}

export interface ApiErrorResponse {
  statusCode: number;
  code: string;
  message: string;
  details?: unknown;
  timestamp: string;
}
