import type { Nutrient } from '@/types/Nutrient';

const nutrientTypeDict: Record<string | Nutrient['type'], string> = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  aqua_vit: 'Водорастворимые витамины',
  lipid_vit: 'Жирорастворимые витамины',
  minerals: 'Минералы',
  other: 'Прочее'
};

const translateNutrientType = (type: string) => nutrientTypeDict[type] || type;

const entityTypeDict: Record<string, string> = {
  nutrient: 'Нутриент',
  ingredient: 'Ингредиент',
  recipe: 'Рецепт',
  user: 'Пользователь'
};

const translateEntityType = (type: string) => entityTypeDict[type] || type;

export { nutrientTypeDict, entityTypeDict, translateNutrientType, translateEntityType };
