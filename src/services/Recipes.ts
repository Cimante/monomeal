import API from './API';

export default class RecipesService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/recipes';

  static async getRecipes() {
    return this.get('/');
  }

  static async getRecipeById(id: string) {
    return this.get(`/${id}`);
  }

  static async createRecipe(data: Record<string, string>) {
    return this.post('/new', data);
  }

  static async updateRecipe(id: string, data: Record<string, string>) {
    return this.patch(`/${id}`, data);
  }

  static async deleteRecipe(id: string) {
    return this.delete(`/${id}`);
  }
}
