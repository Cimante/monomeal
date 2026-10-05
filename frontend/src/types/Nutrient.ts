import type { Nullable } from './_UtilityTypes';

export type TNutrientType = 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals' | 'other';

export interface INutrient {
  _id: string;
  type: TNutrientType;
  name: string;
  description: string;
  units: string;
  alias: string;
  daily_rate: {
    fixed: Nullable<number>; // Если значение фиксированное и не зависит ни от чего
    common: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    sport: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    pregnancy: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    breastfeeding: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    male: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    female: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    weightFactor: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
    weightFactorSport: {
      min: Nullable<number>;
      max: Nullable<number>;
    };
  };
}

export interface INutrientAmount {
  amount: {
    min: Nullable<number>;
    max: Nullable<number>;
  };
  _id: string;
  type?: TNutrientType;
  units?: string;
}

export interface INutrientsAmount {
  [key: string]: INutrientAmount;
}
