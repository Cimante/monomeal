export default interface IUser {
  _id: string;
  name: string;
  weight: number;
  gender: 'male' | 'female';
  target: 'lose' | 'maintain' | 'gain';
  userSettings: {
    preset: 'default' | 'sport' | 'pregnancy' | 'breastfeeding';
  };
}
