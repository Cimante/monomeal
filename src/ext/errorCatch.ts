export default function errorCatch<T>(err: T) {
  return Promise.reject(err);
}
