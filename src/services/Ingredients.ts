import API from './API';

export default class IngredientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/ingredients';

  static async getIngredients(name = '') {
    return this.get(`/?name=${name}`);
  }

  static async getIngredientById(id: string) {
    return this.get(`/id/${id}`);
  }

  static async createIngredient(data: any) {
    return this.post('/new', data);
  }

  static async updateIngredient(id: string, data: any) {
    return this.patch(`/${id}`, data);
  }

  static async deleteIngredient(id: string) {
    return this.delete(`/${id}`);
  }
}