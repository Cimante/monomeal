export interface INutrient {
  _id: string;
  type: 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals';
  name: string;
  description: string;
  units: string;
  daily_rate: number;
  alias: string;
}

export interface INutrientAmount {
  amount: number;
  _id: string;
  type?: INutrient['type'];
}

export interface INutrientsAmount {
  [key: string]: INutrientAmount;
}
