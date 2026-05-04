import type { INutrient } from '@/types/Nutrient';
import type { TLoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import NutrientsService from '@/services/Nutrients';

export const useStore = defineStore('nutrients', () => {
  const nutrients = shallowRef<INutrient[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadNutrients = async ({ onSuccess, onError }: TLoadingCallbacks<INutrient> = {}) => {
    loadingState.value = true;
    await NutrientsService.getNutrients()
      .then((res) => {
        nutrients.value = res.data;
        onSuccess?.(nutrients.value);
      })
      .catch((err) => {
        onError?.(err);
      })
      .finally(() => (loadingState.value = false));
  };

  const replaceNutrient = (updatedNutrient: INutrient) => {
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
    replaceNutrient,
    removeNutrient
  };
});
