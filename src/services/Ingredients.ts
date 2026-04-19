import API from './API';

export default class IngredientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/ingredients';

  static getIngredients() {
    return this.get('/');
  }

  static getIngredientsByName(name = '') {
    return this.get(`/?name=${name}`);
  }

  static getIngredientById(id: string) {
    return this.get(`/id/${id}`);
  }

  static createIngredient(data: Record<string, string>) {
    return this.post('/new', data);
  }

  static updateIngredient(id: string, data: Record<string, string>) {
    return this.patch(`/${id}`, data);
  }

  static deleteIngredient(id: string) {
    return this.delete(`/${id}`);
  }
}
