import type { INutrientsAmount, TNutrientType, INutrient } from '@/types/Nutrient';

export interface IIngredient {
  _id: string;
  name: string;
  description: string;
  labels: string; // string[]
  nutrients: INutrientsAmount;
  isNew: boolean;
}

export interface IIngredientAmount {
  _temporalId: string;
  _id: string;
  amount: number;
}

export type TFilledIngredient = IIngredientAmount & IIngredient;

export type TAmount = {
  min: number | null;
  max: number | null;
};

export interface IIngredientProfile {
  name: string;
  _id: string;
  units: string;
  type: TNutrientType;
  nutrientTotalAmount: TAmount;
  daily_rate: INutrient['daily_rate'];
}
