import type { Connect, Plugin } from 'vite';
import { workouts } from './workouts.ts';

const handleRequest: Connect.NextHandleFunction = (req, res, next) => {
  const { pathname, searchParams } = new URL(req.url ?? '/', 'http://localhost');
  const route = pathname.match(/^\/api\/v1\/workouts(?:\/([^/]+))?\/?$/);
  if (!route) return next();

  function send(status: number, body: unknown) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
  }

  if (req.method !== 'GET') return send(405, { message: 'Метод не поддерживается' });

  const id = route[1];
  if (id) {
    const workout = workouts.find((item) => item.id === id);
    if (!workout) return send(404, { message: 'Тренировка не найдена' });
    return send(200, { data: workout });
  }

  const page = Number(searchParams.get('page') ?? 1);
  const limit = Number(searchParams.get('limit') ?? workouts.length);
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(limit) || limit < 1) {
    return send(400, { message: 'Некорректные параметры страницы' });
  }

  const start = (page - 1) * limit;
  send(200, {
    data: workouts.slice(start, start + limit),
    totalPages: Math.ceil(workouts.length / limit),
  });
};

export const workoutsApi: Plugin = {
  name: 'workouts-api',
  configureServer(server) {
    server.middlewares.use(handleRequest);
  },
  configurePreviewServer(server) {
    server.middlewares.use(handleRequest);
  },
};
