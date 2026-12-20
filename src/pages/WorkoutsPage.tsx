import { Link } from 'react-router';
import { mockWorkouts } from '../data/mockWorkouts';

export function WorkoutsPage() {
  return (
    <>
      <div className="actions">
        <h1>Список тренировок</h1>
        <Link className="button" to="/workouts/new">Создать тренировку</Link>
      </div>
      <div className="plan">
        {mockWorkouts.map((item) => (
          <Link className="row" key={item.id} to={`/workouts/${item.id}`}>
            <strong>{item.title}</strong>
            <span>{item.category} · {item.durationMinutes} мин</span>
          </Link>
        ))}
      </div>
    </>
  );
}
