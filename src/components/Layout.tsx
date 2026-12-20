import { NavLink, Outlet } from 'react-router';
import { CURRENT_DATE } from '../data/mockWorkouts';
import { PageHeader } from './PageHeader';

export function Layout() {
  return (
    <>
      <PageHeader date={CURRENT_DATE} />
      <nav aria-label="Основные разделы">
        <div className="wrap">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/workouts">Тренировки</NavLink>
          <NavLink to="/analytics">Статистика</NavLink>
          <NavLink to="/planner">Калькулятор и импорт</NavLink>
        </div>
      </nav>
      <main className="wrap">
        <Outlet />
      </main>
    </>
  );
}
