import { Link } from 'react-router';
import { WorkoutCard } from '../components/WorkoutCard';
import { useFavorites } from '../context/useFavorites';
import { mockWorkouts } from '../data/mockWorkouts';

export function FavoritesPage() {
  const { favoriteIds, addFavorite, removeFavorite } = useFavorites();
  const favorites = mockWorkouts.filter((workout) => favoriteIds.includes(workout.id));

  return (
    <>
      <h1>Избранное</h1>
      {favorites.length === 0 ? (
        <section className="panel">
          <h2>Избранное пусто</h2>
          <Link to="/workouts">Выбрать тренировки</Link>
        </section>
      ) : (
        <div className="plan">
          {favorites.map((workout) => (
            <WorkoutCard key={workout.id} workout={workout} isFavorite
              onAdd={addFavorite} onRemove={removeFavorite} />
          ))}
        </div>
      )}
    </>
  );
}
