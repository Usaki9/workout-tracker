import { Link } from 'react-router';

export function NewWorkoutPage() {
  return (
    <div className="panel">
      <h1>Создание тренировки</h1>
      <p>Здесь можно будет указать название, упражнения, дату и длительность нового занятия.</p>
      <Link to="/workouts">Вернуться к списку</Link>
    </div>
  );
}
