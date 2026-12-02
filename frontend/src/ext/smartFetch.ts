// Предназначен для работы с GET-запросами.
// Вместо fetch использует axios, потому что на проекте уже используется axios.

import type { AxiosInstance } from 'axios';

const cache = new Map();
const inFlight = new Map();

async function fetchWithRetry<T>(
  axios: AxiosInstance,
  url: string,
  { retries = 5, signal }: { retries?: number; signal?: AbortSignal } = {}
) {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await axios.get<T>(url, { signal });
      if (res.statusText !== 'OK') throw new Error(`HTTP ${res.status}`);
      return await res.data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        if (err.name === 'AbortError') throw err;
      }
      if (attempt === retries) throw err;
      const jitter = Math.random() * 100;

      // Exponential Backoff + Jitter (сдвиг во времени, чтобы не все запросы были одновременно)
      const delay = Math.min(200 * 2 ** attempt + jitter, 5000);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}

export default async function smartFetch<T>(
  axios: AxiosInstance,
  url: string,
  {
    signal,
    retries,
    stale_time = 30_000
  }: { signal?: AbortSignal; retries?: number; stale_time?: number } = {}
) {
  // Stale-while-revalidate. Есть свежий кэш - отдаём сразу.
  const cached = cache.get(url);

  if (cached && Date.now() - cached.timestamp < stale_time) return cached.data;

  // Deduplication. Подписываемся на тот же промис.
  if (inFlight.has(url)) return inFlight.get(url);

  const promise = fetchWithRetry<T>(axios, url, { retries, signal })
    .then((data) => {
      cache.set(url, { data, timestamp: Date.now() });
      return data;
    })
    .finally(() => inFlight.delete(url));

  inFlight.set(url, promise);

  // Возвращаем устаревший кэш, обновление идёт в фоне.
  if (cached) return cached.data;
  return promise;
}
