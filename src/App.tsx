import type { Workout, WorkoutStatus } from './types/workout';
import { CURRENT_DATE, mockWorkouts } from './data/mockWorkouts';
import './App.css';

const STATUS_LABELS: Record<WorkoutStatus, string> = {
  completed: 'Выполнена',
  overdue: 'Просрочена',
  today: 'Сегодня',
  upcoming: 'По плану',
};

function getWorkoutStatus(workout: Workout, referenceDate: string): WorkoutStatus {
  if (workout.isCompleted) {
    return 'completed';
  }
  if (workout.date < referenceDate) {
    return 'overdue';
  }
  if (workout.date === referenceDate) {
    return 'today';
  }
  return 'upcoming';
}

export function App() {
  const workouts = mockWorkouts.map((item) => ({
    ...item,
    status: getWorkoutStatus(item, CURRENT_DATE),
  }));

  const completed = workouts.filter((w) => w.isCompleted);
  const totalMinutes = completed.reduce((sum, w) => sum + w.durationMinutes, 0);
  const totalCalories = completed.reduce((sum, w) => sum + w.calories, 0);
  const favoriteCount = workouts.filter((w) => w.isFavorite).length;

  const urgentWorkouts = workouts.filter(
    (w) => w.status === 'today' || w.status === 'overdue'
  );

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="eyebrow">Дневник тренировок · {CURRENT_DATE}</p>
          <h1>Workout Tracker</h1>
        </div>
        <p className="topbar-note">Личный план и статистика нагрузок</p>
      </header>

      <section className="summary" aria-label="Сводка">
        <div className="summary-cell">
          <span className="summary-label">Выполнено тренировок</span>
          <strong className="summary-num">
            {completed.length} <span className="summary-sub">из {workouts.length}</span>
          </strong>
        </div>

        <div className="summary-cell">
          <span className="summary-label">Время под нагрузкой</span>
          <strong className="summary-num">{totalMinutes} мин</strong>
        </div>

        <div className="summary-cell">
          <span className="summary-label">Расход энергии</span>
          <strong className="summary-num">{totalCalories} ккал</strong>
        </div>

        <div className="summary-cell">
          <span className="summary-label">Избранные программы</span>
          <strong className="summary-num">{favoriteCount}</strong>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Ближайшие и пропущенные</h2>
          <span className="counter">{urgentWorkouts.length}</span>
        </div>

        <div className="urgent-list">
          {urgentWorkouts.map((workout) => (
            <div key={workout.id} className="urgent-row">
              <div className="urgent-main">
                <span className={`status status-${workout.status}`}>
                  <span className="dot" />
                  {STATUS_LABELS[workout.status]}
                </span>
                <strong>{workout.title}</strong>
                <span className="muted">
                  {workout.category} · {workout.muscleGroup}
                </span>
              </div>
              <div className="urgent-right">
                <span>{workout.durationMinutes} мин</span>
                <span className="mono">{workout.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>План тренировок</h2>
          <span className="counter">{workouts.length}</span>
        </div>

        <div className="workout-list">
          {workouts.map((workout) => (
            <article key={workout.id} className="workout-row">
              <div className="workout-top">
                <div className="workout-tags">
                  <span className={`status status-${workout.status}`}>
                    <span className="dot" />
                    {STATUS_LABELS[workout.status]}
                  </span>
                  <span className="tag">{workout.category}</span>
                  {workout.isFavorite && <span className="tag tag-fav">Избранное</span>}
                </div>
                <span className="mono muted">{workout.date}</span>
              </div>

              <h3>{workout.title}</h3>
              <p className="workout-desc">{workout.description}</p>

              <div className="workout-specs">
                <span>Группа мышц: {workout.muscleGroup}</span>
                <span>Длительность: {workout.durationMinutes} мин</span>
                <span>Калории: {workout.calories} ккал</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;