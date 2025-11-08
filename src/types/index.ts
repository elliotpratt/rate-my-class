export interface ClassItem {
  id: number;
  code: string;
  name: string;
  department: string;
  professors: string[];
  description: string;
  overallRating: number;
  totalReviews: number;
  reviews: Review[];
}

export interface Review {
  course: string;
  review: string;
  name: string;
  date: Date;
  professor: string,
  overall: number;
  difficulty: number;
  learning: number;
  participation: number;
  workload: number;
}

export type View = 'login' | 'dashboard' | 'reviewPage';

export type Department = 'Science' | 'Math' | 'Lang' | 'Bible' | 'History';
