import API from './API';

export default class NutrientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/nutrients';

  static async getNutrients() {
    return this.get('/');
  }

  static async getNutrientById(id: string) {
    return this.get(`/${id}`);
  }

  static async createNutrient(payload: Record<string, string>) {
    return this.post('/new', payload);
  }

  static async updateNutrient(id: string, payload: Record<string, string>) {
    return this.patch(`/${id}`, payload);
  }

  static async deleteNutrient(id: string) {
    return this.delete(`/${id}`);
  }
}
