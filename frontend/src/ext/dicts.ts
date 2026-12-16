import type { Nutrient } from '@/types/Nutrient';

const nutrientTypeDict: Record<string | Nutrient['type'], string> = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  aqua_vit: 'Водорастворимые витамины',
  lipid_vit: 'Жирорастворимые витамины',
  minerals: 'Минералы',
  other: 'Прочее'
};

const translateNutrientType = (type: string) => {
  return nutrientTypeDict[type] || type;
};

export { nutrientTypeDict, translateNutrientType };
