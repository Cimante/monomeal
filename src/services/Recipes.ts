import API from './API';

export default class RecipesService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/recipes';

  static getRecipes() {
    return this.get('/');
  }

  static getRecipeById(id: string) {
    return this.get(`/${id}`);
  }

  static createRecipe(data: Record<string, string>) {
    return this.post('/new', data);
  }

  static updateRecipe(id: string, data: Record<string, string>) {
    return this.patch(`/${id}`, data);
  }

  static deleteRecipe(id: string) {
    return this.delete(`/${id}`);
  }
}
