import { useEffect, useMemo, useState } from 'react';

type Result<T> =
  | { loading: true; data: null; error: null }
  | { loading: false; data: T; error: null }
  | { loading: false; data: null; error: Error };

type Loader<K, T> = (key: K, signal: AbortSignal) => Promise<T>;

export function useLoad<K, T>(load: Loader<K, T>, key: K) {
  const [attempt, setAttempt] = useState(0);
  const request = useMemo(() => ({ load, key, attempt }), [load, key, attempt]);
  const [last, setLast] = useState<{
    request: typeof request; result: Result<T>;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function start() {
      try {
        const data = await request.load(request.key, signal);
        if (!signal.aborted) {
          setLast({ request, result: { loading: false, data, error: null } });
        }
      } catch (cause) {
        if (!signal.aborted) {
          const error = cause instanceof Error ? cause : new Error(String(cause));
          setLast({ request, result: { loading: false, data: null, error } });
        }
      }
    }

    void start();
    return () => controller.abort();
  }, [request]);

  // При смене адреса или повторе сразу скрываем результат предыдущего запроса.
  const current = last?.request === request;
  const result: Result<T> = current ? last.result : { loading: true, data: null, error: null };
  return { ...result, retry: () => setAttempt((n) => n + 1) };
}
