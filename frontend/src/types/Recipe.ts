import type { RangeAmount } from '@/types/_UtilityTypes';
import type { IngredientAmount } from '@/types/Ingredient';
import type { NutrientProfile } from '@/types/Nutrient';
import type { ShortTag } from '@/types/Tags';

export interface CreateRecipe {
  name: string;
  description: string; // Описание рецепта по шагам и советы
  type: 'Завтрак' | 'Обед' | 'Ужин' | 'Перекус' | null;
  time: number; // время приготовления в минутах
  difficulty: 1 | 2 | 3 | null; // Сложность приготовления (больше = сложнее)
  servings: number; // Количество порций
  servingSize: RangeAmount; // Вес одной порции в граммах
  labels: ShortTag[]; // Теги/метки/ярлыки рецепта
  ingredients: IngredientAmount[]; // Ингредиенты, используемые в рецепте и их количество
  nutrients: NutrientProfile; // Список всех нутриентов из ингредиентов на величину одной порции
}

export interface Recipe extends CreateRecipe {
  _id: string; // ID в базе данных
  nutrientStats?: {
    // Статистика по всем нутриентам каждого ингредиента в рецепте.
    // Используется при подборе рациона
    _id: string; // ID нутриента
    min: number;
    max: number;
    mean: number; // Среднее
    variance: number; // Дисперсия равномерного распределения. Насколько значения в диапазоне разбросаны относительно среднего
    sd: number; // Стандартное отклонение
  }[];
}
