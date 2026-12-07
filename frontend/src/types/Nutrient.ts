import type { Nullable, RangeAmount } from './_UtilityTypes';

export type NutrientType = 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals' | 'other';

export interface Nutrient {
  _id: string;
  type: NutrientType;
  name: string;
  description: string;
  units: string;
  alias: string;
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

export type NutrientAmount = Pick<Nutrient, '_id' | 'type' | 'units'> & {
  amount: RangeAmount;
};

// Нутриентный профиль рецепта на 1 порцию (по всем ингредиентам)
export interface NutrientProfile {
  [key: string]: NutrientAmount;
}

export type NutrientListItem = Pick<Nutrient, '_id' | 'name' | 'type' | 'units'> &
  Pick<NutrientAmount, 'amount'>;
