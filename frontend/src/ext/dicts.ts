import type { Nutrient } from '@/types/Nutrient';

const nutrientTypeDict: Record<string | Nutrient['type'], string> = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  lipid_vit: 'Жирорастворимые витамины',
  aqua_vit: 'Водорастворимые витамины',
  minerals: 'Минералы',
  // vit_like: 'Витамино-подобные',
  other: 'Прочее'
};

const translateNutrientType = (type: string) => {
  return nutrientTypeDict[type] || type;
};

export { nutrientTypeDict, translateNutrientType };
