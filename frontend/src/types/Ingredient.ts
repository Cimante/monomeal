import type { RangeAmount } from '@/types/_UtilityTypes';
import type { NutrientAmount } from '@/types/Nutrient';
import type { ShortTag } from '@/types/Tags';

export interface Ingredient {
  _id: string; // ID
  name: string; // Название
  description: string; // Описание
  filled: boolean; // Флаг заполнения данными о нутриентах. true = заполнен
  labels: ShortTag[]; // Теги/метки/ярлыки ингредиента
  nutrients: {
    // Содержание нутриентов в ингредиенте
    [key: string]: NutrientAmount;
  };
}

export interface IngredientAmount {
  _id: Ingredient['_id'];
  amount: RangeAmount; // Содержание ингредиента описано диапазоном, т.к. величины типа "столовая/чайная ложка" приблизительны
}

export type IngredientExtend = Ingredient & IngredientAmount;
