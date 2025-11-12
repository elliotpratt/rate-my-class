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
  overall: string;
  difficulty: string;
  learning: string;
  participation: string;
  workload: string;
}

export type View = 'login' | 'dashboard' | 'reviewPage';

export type Department = 'Science' | 'Math' | 'Lang' | 'Bible' | 'History';
