export type TLoadingCallbacks<T> = {
  onSuccess?: (payload: T[]) => void;
  onError?: (err: Error) => void;
};
