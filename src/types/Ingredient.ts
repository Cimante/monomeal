import type { INutrientsAmount } from '@/types/Nutrient';

export interface IIngredient {
  _id: string;
  name: string;
  description: string;
  labels: string; // string[]
  nutrients: INutrientsAmount;
  isNew: boolean;
}

export interface IFilledIngredient extends IIngredient {
  _temporalId?: string;
  name: string;
  amount: number;
}
