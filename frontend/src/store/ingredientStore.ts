import type { IIngredient } from '@/types/Ingredient';
import type { TLoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import IngredientsService from '@/services/Ingredients';

export const useStore = defineStore('ingredients', () => {
  const ingredients = shallowRef<IIngredient[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadIngredients = async ({ onSuccess, onError }: TLoadingCallbacks<IIngredient> = {}) => {
    loadingState.value = true;
    await IngredientsService.getIngredients()
      .then((res) => {
        ingredients.value = res.data;
        onSuccess?.(ingredients.value);
      })
      .catch((err) => onError?.(err))
      .finally(() => (loadingState.value = false));
  };

  const getIngredientById = (id: string) => {
    const search = ingredients.value.find((n) => n._id === id);
    if (!search) {
      throw new Error('Ингредиент не найден');
    }
    return search;
  };

  const replaceIngredient = (updatedIngredient: IIngredient) => {
    ingredients.value = ingredients.value.map((i) => {
      if (i._id === updatedIngredient._id) {
        return updatedIngredient;
      }
      return i;
    });
  };

  const removeIngredient = (id: string) => {
    ingredients.value = ingredients.value.filter((n) => n._id !== id);
  };

  return {
    ingredients,
    loadingState,
    loadIngredients,
    getIngredientById,
    replaceIngredient,
    removeIngredient
  };
});
