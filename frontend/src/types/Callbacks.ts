export type LoadingCallbacks<T> = {
  onSuccess?: (payload: T[]) => void;
  onError?: (err: Error) => void;
};
