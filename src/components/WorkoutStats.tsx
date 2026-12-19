import type { Workout } from '../types/workout';

export function WorkoutStats({ workouts }: { workouts: Workout[] }) {
  const completed = workouts.filter((item) => item.isCompleted);
  const minutes = completed.reduce((sum, item) => sum + item.durationMinutes, 0);
  const calories = completed.reduce((sum, item) => sum + item.calories, 0);
  const favorites = workouts.filter((item) => item.isFavorite);

  return (
    <section className="stats" aria-label="Сводка по тренировкам">
      <div>Выполнено<strong>{completed.length} <small>из {workouts.length}</small></strong>
        <progress value={completed.length} max={workouts.length} aria-label="Выполнено тренировок" />
      </div>
      <div>Время занятий<strong>{minutes} <small>мин</small></strong></div>
      <div>Расход энергии<strong>{calories} <small>ккал</small></strong></div>
      <div>В избранном<strong>{favorites.length} <small>из {workouts.length}</small></strong></div>
    </section>
  );
}
