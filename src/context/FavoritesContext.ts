import { createContext } from 'react';
import type { Workout } from '../types/workout';

type WorkoutId = Workout['id'];

type FavoritesValue = {
  favoriteIds: WorkoutId[];
  addFavorite: (id: WorkoutId) => void;
  removeFavorite: (id: WorkoutId) => void;
};

export const FavoritesContext = createContext<FavoritesValue | null>(null);
