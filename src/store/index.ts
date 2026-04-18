import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

import type { INutrient } from '@/types/Nutrient';
import type { IRecipe } from '@/types/Recipe';

import RecipesService from '@/services/Recipes';
import NutrientsService from '@/services/Nutrients';

export const useStore = defineStore('main', () => {
  const recipes = ref<IRecipe[]>([]);
  const nutrients = ref<INutrient[]>([]);

  const loadRecipes = async () => {
    const { req } = RecipesService.getRecipes();
    await req.then((res) => (recipes.value = res.data));
  };

  const loadNutrients = async () => {
    const { req } = NutrientsService.getNutrients();
    await req.then((res) => (nutrients.value = res.data));
  };

  const getRecipes = computed(() => recipes.value);
  const getNutrients = computed(() => nutrients.value);

  return { recipes, nutrients, loadRecipes, loadNutrients, getRecipes, getNutrients };
});
