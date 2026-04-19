export interface IRecipe {
  _id: string;
  name: string;
  type: 'Завтрак' | 'Обед' | 'Ужин' | 'Перекус';
  time: string; // в минутах
  difficulty: 0 | 1 | 2 | 3;
  appliedIngredients: Record<string, string>[];
  labels: string[];
  recipe: string;
}
