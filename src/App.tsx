import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WorkoutsPage } from './pages/WorkoutsPage';
import { WorkoutPage } from './pages/WorkoutPage';
import { NewWorkoutPage } from './pages/NewWorkoutPage';
import { EditWorkoutPage } from './pages/EditWorkoutPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { PlannerPage } from './pages/PlannerPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { FavoritesPage } from './pages/FavoritesPage';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="favorites" element={<FavoritesPage />} />
        <Route index element={<HomePage />} />
        <Route path="workouts" element={<WorkoutsPage />} />
        <Route path="workouts/new" element={<NewWorkoutPage />} />
        <Route path="workouts/:workoutId" element={<WorkoutPage />} />
        <Route path="workouts/:workoutId/edit" element={<EditWorkoutPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="planner" element={<PlannerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
