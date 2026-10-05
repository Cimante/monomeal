import API from '@/services/API';
import type { INutrient } from '@/types/Nutrient';

export default class NutrientsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/nutrients';

  static getNutrients(smarty = false) {
    return this.get('', smarty);
  }

  static getNutrientById(id: string) {
    return this.get(`/${id}`);
  }

  static createNutrient(payload: INutrient) {
    return this.post('/new', payload);
  }

  static updateNutrient(id: string, payload: Omit<INutrient, '_id'>) {
    // Note: Сервер возвращает результат обновления элемента
    return this.patch(`/${id}`, payload);
  }

  static deleteNutrient(id: string) {
    return this.delete(`/delete/${id}`);
  }
}
