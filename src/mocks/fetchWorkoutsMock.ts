import { mockWorkouts } from '../data/mockWorkouts';
import type { Workout } from '../types/workout';

export function fetchWorkoutsMock(): Promise<Workout[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockWorkouts.map((workout) => ({ ...workout })));
    }, 1000);
  });
}
