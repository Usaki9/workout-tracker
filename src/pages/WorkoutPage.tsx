import { getWorkout } from '../api/api';
import { useLoad } from '../hooks/useLoad';
import { RequestError } from '../components/RequestError';
import { useFavorites } from '../context/useFavorites';
import { WorkoutCard } from '../components/WorkoutCard';
import { Link, useParams } from 'react-router';

export function WorkoutPage() {
  const { favoriteIds, addFavorite } = useFavorites();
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
    <>
      <Link to="/workouts">← К списку тренировок</Link>
      <WorkoutCard workout={workout} detailed
        isFavorite={favoriteIds.includes(workout.id)} onAdd={addFavorite} />
    </>
  );
}
