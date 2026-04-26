import type { IIngredient } from './Ingredient';

export type TAppliedIngredient = {
  ingredient: Partial<IIngredient> & Required<Pick<IIngredient, 'name'>>;
  amount: number;
};

export interface IRecipe {
  _id?: string;
  name: string;
  type: 'Завтрак' | 'Обед' | 'Ужин' | 'Перекус' | null;
  time: number; // в минутах
  difficulty: 1 | 2 | 3 | null;
  appliedIngredients: TAppliedIngredient[];
  labels: string[];
  recipe: string;
}
