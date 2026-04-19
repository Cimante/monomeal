import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

import type { IRecipe } from '@/types/Recipe';
import type { IIngredient } from '@/types/Ingredient';
import type { INutrient } from '@/types/Nutrient';

import RecipesService from '@/services/Recipes';
import NutrientsService from '@/services/Nutrients';
import IngredientsService from '@/services/Ingredients';

export const useStore = defineStore('main', () => {
  const recipes = shallowRef<IRecipe[]>([]);
  const ingredients = shallowRef<IIngredient[]>([]);
  const nutrients = shallowRef<INutrient[]>([]);

  const loadRecipes = async () => {
    const { req } = RecipesService.getRecipes();
    await req.then((res) => (recipes.value = res.data));
  };

  const loadIngredients = async () => {
    const { req } = IngredientsService.getIngredients();
    await req.then((res) => (ingredients.value = res.data));
  };

  const loadNutrients = async () => {
    const { req } = NutrientsService.getNutrients();
    await req.then((res) => (nutrients.value = res.data));
  };

  return { recipes, nutrients, ingredients, loadRecipes, loadIngredients, loadNutrients };
});
