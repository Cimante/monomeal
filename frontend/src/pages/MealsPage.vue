<script setup lang="ts">
import { ref } from 'vue';
import type { Recipe } from '@/types/Recipe';
import { useStore as userStore } from '@/store/userStore';
import MealsService from '@/services/Meals';
import { Button } from '@/components/ui';

interface MealSearchResult {
  recipe: Recipe;
  score: number;
}

const store = userStore();
const results = ref<MealSearchResult[]>([]);

const calcHandler = () => {
  if (!store.currentUser) return;
  MealsService.getMeal(store.currentUser._id).then((res) => {
    results.value = res.data;
  });
};
</script>

<template>
  <section class="MealsPage flex flex-col gap-3">
    <h1 class="b-heading">Тест подбора</h1>
    <Transition name="fade" mode="out-in">
      <span v-if="store.currentUser"
        >Пользователь: {{ store.currentUser.name }} ({{ store.currentUser._id }})</span
      >
      <span v-else>Пользователь не загружен</span>
    </Transition>

    <Button class="w-60" size="sm" @click="calcHandler">Подобрать рецепт</Button>

    <pre v-if="results.length > 0" class="mt-4">
      {{ results[0].recipe.name }} | {{ results[0].score }}
      <sup>Чем меньше score, тем лучше</sup>
    </pre>
  </section>
</template>
