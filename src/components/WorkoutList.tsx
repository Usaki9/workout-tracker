import { useFavorites } from '../context/useFavorites';
import { Link } from 'react-router';
import type { Workout, WorkoutStatus } from '../types/workout';

const labels: Record<WorkoutStatus, string> = {
  completed: 'Выполнена',
  overdue: 'Просрочена',
  today: 'Сегодня',
  upcoming: 'По плану',
};

function getStatus(workout: Workout, date: string): WorkoutStatus {
  if (workout.isCompleted) return 'completed';
  if (workout.date < date) return 'overdue';
  if (workout.date === date) return 'today';
  return 'upcoming';
}

function shortDate(date: string) {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'short', timeZone: 'UTC',
  });
}

type Props = { workouts: Workout[]; date: string };

export function WorkoutList({ workouts, date }: Props) {
  const { favoriteIds } = useFavorites();
  const items = workouts.map((item) => ({ ...item, status: getStatus(item, date) }));
  const urgent = items.filter((item) => item.status === 'today' || item.status === 'overdue');

  return (
    <>
      {urgent.length > 0 && (
        <section className="focus" aria-label="Ближайшие и пропущенные занятия">
          {urgent.map((item) => (
            <article key={item.id} className={item.status}>
              <b>{labels[item.status]} · {shortDate(item.date)}</b>
              <h2>{item.title}</h2>
              <span>{item.category} · {item.durationMinutes} мин · {item.calories} ккал</span>
            </article>
          ))}
        </section>
      )}
      <section>
        <h2>План тренировок <small>{items.length}</small></h2>
        <div className="plan">
          {items.map((item) => (
            <details key={item.id}>
              <summary>
                <time dateTime={item.date}>{shortDate(item.date)}</time>
                <strong>{item.title} {favoriteIds.includes(item.id) && <span aria-label="В избранном" role="img">★</span>}</strong>
                <span>{item.category}</span>
                <span>{item.durationMinutes} мин</span>
                <span>{item.calories} ккал</span>
                <b className={item.status}>{labels[item.status]}</b>
              </summary>
              <p><strong>{item.muscleGroup}.</strong> {item.description} <Link to={`/workouts/${item.id}`}>Открыть карточку</Link></p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
