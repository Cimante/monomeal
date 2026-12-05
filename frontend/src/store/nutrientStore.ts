import type { Nutrient } from '@/types/Nutrient';
import type { LoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { ref } from 'vue';
import NutrientsService from '@/services/Nutrients';

export const useNutrientStore = defineStore('nutrients', () => {
  const nutrients = ref<Nutrient[]>([]);
  const loadingState = ref<boolean>(false);

  const loadNutrients = async ({ onSuccess, onError }: LoadingCallbacks<Nutrient> = {}) => {
    loadingState.value = true;
    return NutrientsService.getNutrients()
      .then((res) => {
        nutrients.value = res.data;
        onSuccess?.(nutrients.value);
      })
      .catch((err) => {
        onError?.(err);
      })
      .finally(() => (loadingState.value = false));
  };

  const getNutrientById = (id: string): Nutrient => {
    const search = nutrients.value.find((n) => n._id === id);
    if (!search) {
      throw new Error('Нутриент не найден');
    }
    return search;
  };

  const replaceNutrient = (updatedNutrient: Nutrient) => {
    nutrients.value = nutrients.value.map((n) => {
      if (n._id === updatedNutrient._id) {
        return updatedNutrient;
      }
      return n;
    });
  };

  const removeNutrient = (id: string) => {
    nutrients.value = nutrients.value.filter((n) => n._id !== id);
  };

  return {
    nutrients,
    loadingState,
    loadNutrients,
    getNutrientById,
    replaceNutrient,
    removeNutrient
  };
});
