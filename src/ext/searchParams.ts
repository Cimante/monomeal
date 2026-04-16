export default function getSearchParams<T>(
  payload: T,
  defaults: Record<string, unknown> = {},
  serialize = false
) {
  const searchParams: URLSearchParams = new URLSearchParams();
  Object.entries(Object.assign(defaults, payload)).forEach(([key, value]) => {
    if (!serialize) {
      searchParams.set(key, String(value));
    } else if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, v));
    } else {
      searchParams.set(key, String(value));
    }
  });
  return searchParams;
}
