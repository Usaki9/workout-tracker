import { useFavorites } from '../context/useFavorites';
import { WorkoutCard } from '../components/WorkoutCard';
import { Link, useParams } from 'react-router';
import { mockWorkouts } from '../data/mockWorkouts';

export function WorkoutPage() {
  const { favoriteIds, addFavorite } = useFavorites();
  const { workoutId } = useParams();
  const workout = mockWorkouts.find((item) => item.id === workoutId);
  if (!workout) {
    return (
      <div className="panel">
        <h1>Тренировка не найдена</h1>
        <Link to="/workouts">К списку тренировок</Link>
      </div>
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
