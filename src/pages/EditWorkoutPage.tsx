import { Link, useParams } from 'react-router';
import { mockWorkouts } from '../data/mockWorkouts';
import { NotFoundPage } from './NotFoundPage';

export function EditWorkoutPage() {
  const { workoutId } = useParams();
  const workout = mockWorkouts.find((item) => item.id === workoutId);
  if (!workout) return <NotFoundPage />;

  return (
    <div className="panel">
      <h1>Редактирование тренировки</h1>
      <p>Здесь можно будет изменить дату, длительность и описание занятия «{workout.title}».</p>
      <Link to={`/workouts/${workout.id}`}>Вернуться к карточке</Link>
    </div>
  );
}
