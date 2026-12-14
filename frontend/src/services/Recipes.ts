import API from '@/services/API';
import type { Recipe } from '@/types/Recipe';
import type { AxiosResponse } from 'axios';

export default class RecipesService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/recipes';

  static getRecipes(smarty = false) {
    return this.get('/', smarty);
  }

  static getRecipesByName(name: Recipe['name']) {
    return this.get(`/?name=${name}`);
  }

  static getRecipeById(id: string, smarty = false) {
    return this.get(`/${id}`, smarty);
  }

  static getRecipesByIds(ids: Recipe['_id'][], smarty = false) {
    return this.get<Recipe>(`/many?ids=${ids.concat(',')}`, smarty).then(
      (res: AxiosResponse<Recipe[]>) => Promise.resolve(res.data)
    );
  }

  static createRecipe(data: Recipe) {
    return this.post('/new', data);
  }

  static updateRecipe(id: string, data: Omit<Recipe, '_id'>) {
    // Note: Сервер возвращает результат обновления элемента
    return this.patch<Recipe>(`/${id}`, data).then((res) => res);
  }

  static deleteRecipe(id: string) {
    return this.delete(`/${id}`);
  }
}
