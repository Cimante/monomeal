import type { INutrient } from '@/types/Nutrient';

const nutrientTypeDict: Record<INutrient['type'], string> = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  lipid_vit: 'Жирорастворимые витамины',
  aqua_vit: 'Водорастворимые витамины',
  minerals: 'Минералы'
  // vit_like: 'Витамино-подобные',
  // other: 'Прочее'
};

export { nutrientTypeDict };
