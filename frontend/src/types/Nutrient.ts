import type { Nullable, RangeAmount } from './_UtilityTypes';

export type NutrientType = 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals' | 'other';

export interface CreateNutrient {
  type: NutrientType;
  name: string;
  description: string;
  units: string;
  alias: string;
  order: number;
  weight: number; // Вес нутриента в расчётах подбора рациона
  daily_rate: {
    fixed: Nullable<number>; // Если значение фиксированное и не зависит ни от чего
    common: RangeAmount;
    sport: RangeAmount;
    pregnancy: RangeAmount;
    breastfeeding: RangeAmount;
    male: RangeAmount;
    female: RangeAmount;
    weightFactor: RangeAmount;
    weightFactorSport: RangeAmount;
  };
}

export interface Nutrient extends CreateNutrient {
  _id: string;
  fullOrder: number; // order + порядок типа
}

export type NutrientAmount = Pick<Nutrient, '_id' | 'type' | 'units' | 'fullOrder'> & {
  amount: RangeAmount;
};

// Нутриентный профиль рецепта на 1 порцию (по всем ингредиентам)
export interface NutrientProfile {
  [key: string]: NutrientAmount;
}

export type NutrientListItem = Pick<Nutrient, '_id' | 'name' | 'type' | 'units' | 'fullOrder'> &
  Pick<NutrientAmount, 'amount'>;
