import type { NutrientAmount } from '@/types/Nutrient';
import type { RangeAmount } from '@/types/_UtilityTypes';

export interface Ingredient {
  _id: string; // ID
  name: string; // Название
  description: string; // Описание
  filled: boolean; // Флаг заполнения данными о нутриентах. true = заполнен
  labels: string[]; // Теги/метки/ярлыки ингредиента
  nutrients: {
    // Содержание нутриентов в ингредиенте
    [key: string]: NutrientAmount;
  };
}

export interface IngredientAmount {
  _id: string;
  amount: RangeAmount; // Содержание ингредиента описано диапазоном, т.к. величины типа "столовая/чайная ложка" приблизительны
}

export type IngredientExtend = Ingredient & IngredientAmount;
