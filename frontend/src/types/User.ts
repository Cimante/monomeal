import type { RangeAmount } from './_UtilityTypes';
import type { Recipe } from '@/types/Recipe';

export type UserGender = 'male' | 'female';
export type UserTarget = 'lose' | 'maintain' | 'gain';
export type UserPreset = 'default' | 'sport' | 'pregnancy' | 'breastfeeding';

export const activity = {
  0: 1.2, // Сидячий образ жизни, отсутствие тренировок
  1: 1.375, // Легкая активность (небольшие упражнения или прогулки 1–3 раза в неделю)
  2: 1.55, // Умеренная активность (тренировки 3–4 раза в неделю)
  3: 1.7, // Высокая активность (интенсивные тренировки 5–7 раз в неделю или тяжелая физическая работа)
  4: 1.9 // Экстремальная нагрузка (очень тяжелый труд или тренировки по несколько раз в день)
} as const;

export type ActivityLevel = keyof typeof activity;
export interface MealTime {
  name: string;
  group: Recipe['type'];
  caloriePercent: number; // 0 - 100
}

// Дневная норма не должна ничего знать о нутриенте кроме ID.
// type и units нутриентов нужно взять по ID
export type DailyRate = RangeAmount & {
  _id: string;
};

export type UserMacronutrients = {
  calories: number;
  proteins: number;
  lipids: number;
  carbs: number;
};

// Данные при создании пользователя
export interface CreateUser {
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: UserGender;
  target: UserTarget;
  userSettings: {
    preset: UserPreset;
    activityType: ActivityLevel;
  } & UserMacronutrients;
  mealtimes: MealTime[];
}

export interface User extends CreateUser {
  _id: string;
  dailyRates?: {
    [key: string]: DailyRate;
  };
}
