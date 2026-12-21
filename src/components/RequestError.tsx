import { HttpError } from '../api/request';

type Props = { error: Error; onRetry: () => void };

export function RequestError({ error, onRetry }: Props) {
  const missing = error instanceof HttpError && error.status === 404;
  return (
    <section className="panel" role="alert">
      <h2>{missing ? 'Тренировка не найдена' : 'Не удалось загрузить данные'}</h2>
      <button className="favorite" onClick={onRetry}>Повторить</button>
    </section>
  );
}
