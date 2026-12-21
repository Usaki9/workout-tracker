import { Link } from 'react-router';
import type { Workout } from '../types/workout';

type Props = {
  workout: Workout;
  isFavorite: boolean;
  onAdd: (id: string) => void;
  onRemove?: (id: string) => void;
  detailed?: boolean;
};

export function WorkoutCard({ workout, isFavorite, onAdd, onRemove, detailed }: Props) {
  const info = `${workout.category} · ${workout.durationMinutes} мин · ${workout.calories} ккал`;
  const action = onRemove ? (
    <button className="favorite remove" onClick={() => onRemove(workout.id)}>Удалить из избранного</button>
  ) : (
    <button className="favorite" disabled={isFavorite} onClick={() => onAdd(workout.id)}>
      {isFavorite ? '★ В избранном' : 'В избранное'}
    </button>
  );

  if (detailed) {
    return (
      <section className="panel">
        <p>Карточка тренировки · {info}</p>
        <h1>{workout.title}</h1>
        <p>{workout.description}</p>
        <div className="actions">
          {action}
          <Link className="button" to="edit">Редактировать</Link>
        </div>
      </section>
    );
  }

  return (
    <article className="row">
      <Link to={`/workouts/${workout.id}`}>
        <strong>{workout.title}</strong>
        <span>{info}</span>
      </Link>
      {action}
    </article>
  );
}
