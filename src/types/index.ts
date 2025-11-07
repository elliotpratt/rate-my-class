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
  course_number: string;
  review: string;
  name: string;
  date: Date;
  overall_rating: number;
  writing_rating: number;
  reading_rating: number;
  difficulty_rating: number;
  hw_load_rating: number;
  test_heavy_rating: number;
}

export type View = 'login' | 'dashboard' | 'reviewPage';

export type Department = 'Science' | 'Math' | 'Lang' | 'Bible' | 'History';
