import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

import type { INutrient } from '@/types/Nutrients';

import RecipesService from '@/services/Recipes';
import NutrientsService from '@/services/Nutrients';

export const useStore = defineStore('main', () => {
  const recipes = ref([]);
  const nutrients = ref<INutrient[]>([]);

  const loadRecipes = async () => {
    await RecipesService.getRecipes().then((res) => (recipes.value = res));
  };

  const loadNutrients = async () => {
    const { req } = await NutrientsService.getNutrients();
    await req.then((res) => (nutrients.value = res));
  };

  const getRecipes = computed(() => recipes.value);
  const getNutrients = computed(() => nutrients.value);

  return { recipes, nutrients, loadRecipes, loadNutrients, getRecipes, getNutrients };
});
