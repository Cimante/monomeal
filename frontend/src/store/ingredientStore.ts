import type { Ingredient } from '@/types/Ingredient';
import type { LoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import IngredientsService from '@/services/Ingredients';

export const useIngredientStore = defineStore('ingredients', () => {
  const ingredients = shallowRef<Ingredient[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadIngredients = async ({ onSuccess, onError }: LoadingCallbacks<Ingredient> = {}) => {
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

  const replaceIngredient = (updatedIngredient: Ingredient) => {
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
