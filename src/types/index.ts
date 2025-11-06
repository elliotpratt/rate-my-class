export interface ClassItem {
  id: number;
  code: string;
  name: string;
  department: string;
  professor: string;
  description: string;
  overallRating: number;
  totalReviews: number;
  reviews: Review[];
}

export interface Review {
  id: number;
  overall: number;
  difficulty: number;
  learning: number;
  participate: number;
  workload: number;
  comment: string;
  date: string;
  studentName: string;
}

export type View = 'login' | 'dashboard' | 'reviewPage';

export type Department = 'Science' | 'Math' | 'Lang' | 'Bible' | 'History';