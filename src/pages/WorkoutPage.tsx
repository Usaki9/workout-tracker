import { Link, useParams } from 'react-router';
import { mockWorkouts } from '../data/mockWorkouts';
import { NotFoundPage } from './NotFoundPage';

export function WorkoutPage() {
  const { workoutId } = useParams();
  const workout = mockWorkouts.find((item) => item.id === workoutId);
  if (!workout) return <NotFoundPage />;

  return (
    <>
      <Link to="/workouts">← К списку тренировок</Link>
      <section className="panel">
        <p>Карточка тренировки · {workout.category} · {workout.durationMinutes} мин</p>
        <h1>{workout.title}</h1>
        <p>{workout.description}</p>
        <Link className="button" to="edit">Редактировать</Link>
      </section>
    </>
  );
}
