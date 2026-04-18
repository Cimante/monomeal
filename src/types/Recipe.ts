export interface IRecipe {
  _id: string;
  name: string;
  type: string; // Завтрак Обед Ужин Перекус
  time: string;
  difficulty: number;
  appliedIngredients: Record<string, string>[];
  labels: string[];
  recipe: string;
}
