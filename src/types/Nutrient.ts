export interface INutrient {
  _id?: string;
  type: 'macro' | 'amino' | 'lipid_vit' | 'aqua_vit' | 'minerals';
  name: string;
  description: string;
  units: string;
  daily_rate: number;
  alias: string;
}
