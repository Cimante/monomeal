import type { RangeAmount } from '@/types/_UtilityTypes';
import type { IngredientAmount } from '@/types/Ingredient';
import type { NutrientProfile } from '@/types/Nutrient';

export interface Recipe {
  _id?: string; // ID в базе данных
  name: string;
  description: string; // Описание рецепта по шагам и советы
  type: 'Завтрак' | 'Обед' | 'Ужин' | 'Перекус' | null;
  time: number; // время приготовления в минутах
  difficulty: 1 | 2 | 3 | null; // Сложность приготовления (больше = сложнее)
  servings: number; // Количество порций
  servingSize: RangeAmount; // Вес одной порции в граммах
  labels: string[]; // Теги/метки/ярлыки рецепта
  ingredients: IngredientAmount[]; // Ингредиенты, используемые в рецепте и их количество
  nutrients?: NutrientProfile; // Список всех нутриентов из ингредиентов на величину одной порции
  nutrientStats?: {
    // Статистика по всем нутриентам каждого ингредиента в рецепте.
    // Используется при подборе рациона
    [key: string]: {
      min: number;
      max: number;
      mean: number;
      variance: number;
      sd: number;
    };
  };
}
