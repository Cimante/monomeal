import API from '@/services/API';
import type { MealSearchResult, TodayMealSearchResult } from '@/types/Meals';

export default class MealsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/meals';

  static getMeal(userId: string) {
    return this.get<MealSearchResult>(`/?userId=${userId}`, false);
  }

  static getFullMeal(userId: string): Promise<TodayMealSearchResult> {
    return this.get<TodayMealSearchResult>(`/today?userId=${userId}`, false).then((res) =>
      Promise.resolve(res.data)
    );
  }
}
