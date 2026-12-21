import { BASE_URL } from '../config';

export class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

export async function getJSON<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(BASE_URL + path, { signal });
  if (!response.ok) throw new HttpError(response.status);
  return response.json();
}
