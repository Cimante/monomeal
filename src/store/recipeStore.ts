import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

import type { IRecipe } from '@/types/Recipe';

import RecipesService from '@/services/Recipes';

export const useStore = defineStore('recipes', () => {
  const recipes = shallowRef<IRecipe[]>([]);

  const loadRecipes = async () => {
    await RecipesService.getRecipes().then((res) => (recipes.value = res.data));
  };

  const replaceRecipe = (updatedRecipe: IRecipe) => {
    recipes.value = recipes.value.map((r) => {
      if (r._id === updatedRecipe._id) {
        return updatedRecipe;
      }
      return r;
    });
  };

  const removeRecipe = (id: string) => {
    recipes.value = recipes.value.filter((r) => r._id !== id);
  };

  return { recipes, loadRecipes, replaceRecipe, removeRecipe };
});
