import type { Workout } from '../types/workout';
import { getJSON } from './request';

type WorkoutPage = { data: Workout[]; totalPages: number };

export function getWorkouts(page: number, signal: AbortSignal) {
  return getJSON<WorkoutPage>(`/workouts?page=${page}&limit=3`, signal);
}

export async function getAllWorkouts(_: null, signal: AbortSignal) {
  const result = await getJSON<WorkoutPage>('/workouts', signal);
  return result.data;
}

export async function getWorkout(id: string, signal: AbortSignal) {
  const result = await getJSON<{ data: Workout }>(`/workouts/${encodeURIComponent(id)}`, signal);
  return result.data;
}

export function getFavorites(ids: string[], signal: AbortSignal) {
  return Promise.all(ids.map((id) => getWorkout(id, signal)));
}
