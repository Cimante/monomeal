import type { Recipe } from '@/types/Recipe';
import type { LoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import RecipesService from '@/services/Recipes';

export const useRecipeStore = defineStore('recipes', () => {
  const recipes = shallowRef<Recipe[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadRecipes = async ({ onSuccess, onError }: LoadingCallbacks<Recipe> = {}) => {
    loadingState.value = true;
    await RecipesService.getRecipes()
      .then((res) => {
        recipes.value = res.data;
        onSuccess?.(res.data);
      })
      .catch((err) => {
        onError?.(err);
      })
      .finally(() => (loadingState.value = false));
  };

  const replaceRecipe = (updatedRecipe: Recipe) => {
    if (!recipes.value) return;
    recipes.value = recipes.value.map((r) => {
      if (r._id === updatedRecipe._id) {
        return updatedRecipe;
      }
      return r;
    });
  };

  const removeRecipe = (id: string) => {
    if (!recipes.value) return;
    recipes.value = recipes.value.filter((r) => r._id !== id);
  };

  return { recipes, loadingState, loadRecipes, replaceRecipe, removeRecipe };
});
