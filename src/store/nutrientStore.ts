import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

import type { INutrient } from '@/types/Nutrient';
import NutrientsService from '@/services/Nutrients';

export const useStore = defineStore('nutrients', () => {
  const nutrients = shallowRef<INutrient[]>([]);

  const loadNutrients = async () => {
    await NutrientsService.getNutrients().then((res) => (nutrients.value = res.data));
  };

  const replaceNutrient = (updatedNutrient: INutrient) => {
    nutrients.value = nutrients.value.map((n) => {
      if (n._id === updatedNutrient._id) {
        return updatedNutrient;
      }
      return n;
    });
  };

  return { nutrients, loadNutrients, replaceNutrient };
});
