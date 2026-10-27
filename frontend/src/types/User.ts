import type { Nullable } from './_UtilityTypes';
import type { IRecipe } from './Recipe';
export interface TMealTime {
  name: string;
  group: IRecipe['type'];
  caloriePercent: number; // 0 - 100
}
export interface ICreateUser {
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female';
  target: 'lose' | 'maintain' | 'gain';
  userSettings: {
    preset: 'default' | 'sport' | 'pregnancy' | 'breastfeeding';
    activityType: 0 | 1 | 2 | 3 | 4;
    calories: number;
    proteins: number;
    lipids: number;
    carbs: number;
  };
  mealtimes: TMealTime[];
}

export interface IUser extends ICreateUser {
  _id: string;
  dailyRates?: {
    [key: string]: {
      _id: string;
      type: string;
      units: string;
      min: Nullable<number>;
      max: Nullable<number>;
    };
  };
}

export type UserState = {
  calories: number;
  proteins: number;
  lipids: number;
  carbs: number;
};
