import { getFavorites } from '../api/api';
import { useLoad } from '../hooks/useLoad';
import { RequestError } from '../components/RequestError';
import { Link } from 'react-router';
import { WorkoutCard } from '../components/WorkoutCard';
import { useFavorites } from '../context/useFavorites';

export function FavoritesPage() {
  const { favoriteIds, addFavorite, removeFavorite } = useFavorites();

  const { data: favorites, loading, error, retry } = useLoad(getFavorites, favoriteIds);

  if (loading) return <p role="status">Загрузка...</p>;
  if (error) return <RequestError error={error} onRetry={retry} />;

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
