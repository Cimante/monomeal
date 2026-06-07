export type TNutrientType = 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals';

export interface INutrient {
  _id: string;
  type: TNutrientType;
  name: string;
  description: string;
  units: string;
  daily_rate: number;
  alias: string;
}

export interface INutrientAmount {
  amount: number;
  _id: string;
  type?: TNutrientType;
}

export interface INutrientsAmount {
  [key: string]: INutrientAmount;
}

interface INutrientExtend {
  _id: string;
  type: TNutrientType;
  name: string;
  description: string;
  units: string;
  alias: string;
  daily_rate: {
    fixed: number | null; // Если значение фиксированное и не зависит ни от чего
    common: {
      min: number | null;
      max: number | null;
    };
    sport: {
      min: number | null;
      max: number | null;
    };
    pregnancy: {
      min: number | null;
      max: number | null;
    };
    breastfeeding: {
      min: number | null;
      max: number | null;
    };
    male: {
      min: number | null;
      max: number | null;
    };
    female: {
      min: number | null;
      max: number | null;
    };
    ageFactor: {
      min: number | null;
      max: number | null;
    };
  };
}
