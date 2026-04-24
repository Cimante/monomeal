import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

import type { IIngredient } from '@/types/Ingredient';
import IngredientsService from '@/services/Ingredients';

export const useStore = defineStore('ingredients', () => {
  const ingredients = shallowRef<IIngredient[]>([]);

  const loadIngredients = async () => {
    await IngredientsService.getIngredients().then((res) => (ingredients.value = res.data));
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

  return { ingredients, loadIngredients, replaceIngredient, removeIngredient };
});
