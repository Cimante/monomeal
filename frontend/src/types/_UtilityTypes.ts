export type Nullable<T = void> = T | null;

export type RangeAmount = {
  min: Nullable<number>;
  max: Nullable<number>;
};
