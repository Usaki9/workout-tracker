export type WorkoutCategory = 'Силовая' | 'Кардио' | 'Растяжка' | 'Функциональная';

export type WorkoutStatus = 'completed' | 'overdue' | 'today' | 'upcoming';

export interface Workout {
  id: string;
  title: string;
  description: string;
  category: WorkoutCategory;
  muscleGroup: string;
  durationMinutes: number;
  calories: number;
  date: string;
  isCompleted: boolean;
  isFavorite: boolean;
}