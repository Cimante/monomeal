import API from '@/services/API';
import type { Ingredient } from '@/types/Ingredient';

export default class IngredientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/ingredients';

  static getIngredients(smarty = false) {
    return this.get('', smarty);
  }

  static getIngredientsByName(name = '', smarty = false) {
    return this.get(`/?name=${name}`, smarty);
  }

  static getIngredientById(id: string, smarty = false) {
    return this.get(`/${id}`, smarty);
  }

  static createIngredient(data: Ingredient) {
    return this.post('/new', data);
  }

  static async createEmptyIngredient(name: string) {
    return this.put<Ingredient>('/new-empty', { name }).then((res) => res.data);
  }

  static updateIngredient(id: string, data: Partial<Ingredient>) {
    // Note: Сервер возвращает результат обновления элемента
    return this.patch<Ingredient>(`/${id}`, data);
  }

  static deleteIngredient(id: string) {
    return this.delete(`/${id}`);
  }
}
