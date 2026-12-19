import { useEffect, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { WorkoutStats } from '../components/WorkoutStats';
import { WorkoutList } from '../components/WorkoutList';
import { CURRENT_DATE } from '../data/mockWorkouts';
import { fetchWorkoutsMock } from '../mocks/fetchWorkoutsMock';
import type { Workout } from '../types/workout';

export function HomePage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchWorkoutsMock().then((data) => {
      if (active) {
        setWorkouts(data);
        setIsLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader date={CURRENT_DATE} />
      <main className="wrap">
        <h1>Дневник тренировок</h1>
        <p>Следите за выполнением плана и нагрузкой по завершённым занятиям.</p>
        {isLoading ? (
          <p role="status">Загрузка...</p>
        ) : (
          <>
            <WorkoutStats workouts={workouts} />
            <WorkoutList workouts={workouts} date={CURRENT_DATE} />
          </>
        )}
      </main>
    </>
  );
}
