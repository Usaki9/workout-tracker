import { useFavorites } from '../context/useFavorites';
import { WorkoutCard } from '../components/WorkoutCard';
import { Link } from 'react-router';
import { mockWorkouts } from '../data/mockWorkouts';

export function WorkoutsPage() {
  const { favoriteIds, addFavorite } = useFavorites();
  return (
    <>
      <div className="actions">
        <h1>Список тренировок</h1>
        <Link className="button" to="/workouts/new">Создать тренировку</Link>
      </div>
      <div className="plan">
        {mockWorkouts.map((item) => (
          <WorkoutCard key={item.id} workout={item}
            isFavorite={favoriteIds.includes(item.id)} onAdd={addFavorite} />
        ))}
      </div>
    </>
  );
}
