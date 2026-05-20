import type { INutrientsAmount } from '@/types/Nutrient';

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

export type TFilledIngredient = Partial<IIngredientAmount> & IIngredient;
