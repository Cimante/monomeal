export interface IIngredient {
  _id: string;
  name: string;
  description: string;
  labels: string[];
  nutrients: {
    [key: string]: {
      amount: number;
      _id: string;
    }[];
  };
  isNew: boolean;
}
