import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div className="panel">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или выберите раздел в меню.</p>
      <Link to="/">На главную</Link>
    </div>
  );
}
