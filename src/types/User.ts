export default interface IUser {
  _id: string;
  username: string;
  weight: number;
  target: 'lose' | 'maintain' | 'gain';
  gender: 'male' | 'female';
  userSettings: {
    preset: 'default' | 'sport' | 'pregnancy' | 'breastfeeding';
  };
}
