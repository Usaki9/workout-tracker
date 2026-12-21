import { Link, useSearchParams } from 'react-router';
import { getWorkouts } from '../api/api';
import { RequestError } from '../components/RequestError';
import { WorkoutCard } from '../components/WorkoutCard';
import { useFavorites } from '../context/useFavorites';
import { useLoad } from '../hooks/useLoad';

export function WorkoutsPage() {
  const { favoriteIds, addFavorite } = useFavorites();
  const [params] = useSearchParams();
  const value = Number(params.get('page'));
  const page = Number.isSafeInteger(value) && value > 0 ? value : 1;
  const { data: catalog, loading, error, retry } = useLoad(getWorkouts, page);

  return (
    <>
      <div className="actions">
        <h1>Список тренировок</h1>
        <Link className="button" to="/workouts/new">Создать тренировку</Link>
      </div>
      {loading ? (
        <p role="status">Загрузка...</p>
      ) : error ? (
        <RequestError error={error} onRetry={retry} />
      ) : catalog.data.length === 0 ? (
        <section className="panel">
          <h2>Тренировок пока нет</h2>
          {page > 1 && <Link to="/workouts">На первую страницу</Link>}
        </section>
      ) : (
        <>
          <div className="plan">
            {catalog.data.map((item) => (
              <WorkoutCard key={item.id} workout={item}
                isFavorite={favoriteIds.includes(item.id)} onAdd={addFavorite} />
            ))}
          </div>
          <div className="pagination" role="navigation" aria-label="Страницы тренировок">
            {Array.from({ length: catalog.totalPages }, (_, index) => (
              <Link key={index} to={`?page=${index + 1}`}
                aria-current={page === index + 1 ? 'page' : undefined}>
                {index + 1}
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
