import type { Recipe } from './Recipe';

export interface MealSearchResult {
  recipe: {
    id: Recipe['_id'];
    name: Recipe['name'];
  };
  score: number;
}

export type TodayMealSearchResult = {
  [key: string]: MealSearchResult | null;
};
