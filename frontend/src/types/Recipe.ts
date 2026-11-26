import type { TFilledIngredient, IIngredientProfile } from './Ingredient';

export interface IRecipe {
  _id?: string;
  name: string;
  type: 'Завтрак' | 'Обед' | 'Ужин' | 'Перекус' | null;
  time: number; // в минутах
  servings?: number;
  servingSize?: number;
  recipeNutrientsPerServing?: IIngredientProfile[];
  difficulty: 1 | 2 | 3 | null;
  appliedIngredients: TFilledIngredient[];
  labels: string[];
  recipe: string;
}
