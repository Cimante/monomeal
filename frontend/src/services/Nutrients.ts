import API from '@/services/API';
import type { Nutrient } from '@/types/Nutrient';

export default class NutrientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/nutrients';

  static getNutrients(smarty = false) {
    return this.get('', smarty);
  }

  static getNutrientsByName(name: Nutrient['name']) {
    return this.get(`/?name=${name}`);
  }

  static getNutrientById(id: string) {
    return this.get(`/${id}`);
  }

  static createNutrient(payload: Nutrient) {
    return this.post('/new', payload);
  }

  static updateNutrient(id: string, payload: Omit<Nutrient, '_id'>) {
    // Note: Сервер возвращает результат обновления элемента
    return this.patch<Nutrient>(`/${id}`, payload);
  }

  static deleteNutrient(id: string) {
    return this.delete(`/delete/${id}`);
  }
}
