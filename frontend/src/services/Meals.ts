import API from '@/services/API';

export default class MealsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/meals';

  static getMeal(userId: string) {
    return this.get(`/?userId=${userId}`, false);
  }
}
