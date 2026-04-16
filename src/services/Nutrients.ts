import API from './API';

export default class NutrientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/nutrients';

  static getNutrients() {
    return this.get('/');
  }

  static getNutrientById(id: string) {
    return this.get(`/${id}`);
  }

  static createNutrient(payload: Record<string, string>) {
    return this.post('/new', payload);
  }

  static updateNutrient(id: string, payload: Record<string, string>) {
    return this.patch(`/${id}`, payload);
  }

  static deleteNutrient(id: string) {
    return this.delete(`/${id}`);
  }
}
