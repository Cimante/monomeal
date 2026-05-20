import API from '@/services/API';
import type { IRecipe } from '@/types/Recipe';

export default class RecipesService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/recipes';

  static getRecipes(smarty = false) {
    return this.get('', smarty);
  }

  static getRecipeById(id: string, smarty = false) {
    return this.get(`/${id}`, smarty);
  }

  static createRecipe(data: IRecipe) {
    return this.post('/new', data);
  }

  static updateRecipe(id: string, data: Omit<IRecipe, '_id'>) {
    // Note: Сервер возвращает результат обновления элемента
    return this.patch(`/${id}`, data);
  }

  static deleteRecipe(id: string) {
    return this.delete(`/${id}`);
  }
}
