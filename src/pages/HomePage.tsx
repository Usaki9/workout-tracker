import { CURRENT_DATE } from '../config';
import { getAllWorkouts } from '../api/api';
import { useLoad } from '../hooks/useLoad';
import { RequestError } from '../components/RequestError';
import { WorkoutStats } from '../components/WorkoutStats';
import { WorkoutList } from '../components/WorkoutList';

export function HomePage() {
  const { data: workouts, loading, error, retry } = useLoad(getAllWorkouts, null);

  return (
    <>
      <h1>Дневник тренировок</h1>
      <p>Следите за выполнением плана и нагрузкой по завершённым занятиям.</p>
      {loading ? (
        <p role="status">Загрузка...</p>
      ) : error ? (
        <RequestError error={error} onRetry={retry} />
      ) : !workouts.length ? (
        <p role="status">Тренировок пока нет</p>
      ) : (
        <>
          <WorkoutStats workouts={workouts} />
          <WorkoutList workouts={workouts} date={CURRENT_DATE} />
        </>
      )}
    </>
  );
}
