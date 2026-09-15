import type { Nullable } from './_UtilityTypes';

export interface ICreateUser {
  name: string;
  weight: number;
  gender: 'male' | 'female';
  target: 'lose' | 'maintain' | 'gain';
  userSettings: {
    preset: 'default' | 'sport' | 'pregnancy' | 'breastfeeding';
  };
}

export interface IUser extends ICreateUser {
  _id: string;
  dailyRates: {
    [key: string]: {
      _id: string;
      type: string;
      units: string;
      min: Nullable<number>;
      max: Nullable<number>;
    };
  };
}
