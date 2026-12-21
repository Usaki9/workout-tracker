import { getWorkout } from '../api/api';
import { useLoad } from '../hooks/useLoad';
import { RequestError } from '../components/RequestError';
import { Link, useParams } from 'react-router';

export function EditWorkoutPage() {
  const { workoutId = '' } = useParams();
  const { data: workout, loading, error, retry } = useLoad(getWorkout, workoutId);

  if (loading) return <p role="status">Загрузка...</p>;
  if (error) {
    return (
      <>
        <Link to="/workouts">← К списку тренировок</Link>
        <RequestError error={error} onRetry={retry} />
      </>
    );
  }

  return (
    <div className="panel">
      <h1>Редактирование тренировки</h1>
      <p>Здесь можно будет изменить дату, длительность и описание занятия «{workout.title}».</p>
      <Link to={`/workouts/${workout.id}`}>Вернуться к карточке</Link>
    </div>
  );
}
