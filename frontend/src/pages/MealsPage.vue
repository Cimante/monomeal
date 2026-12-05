<script setup lang="ts">
import { ref } from 'vue';
import type { Recipe } from '@/types/Recipe';
import { useUserStore } from '@/store/userStore';
import MealsService from '@/services/Meals';
import { Button } from '@/components/ui';

interface MealSearchResult {
  recipe: Recipe;
  score: number;
}

const store = useUserStore();
const results = ref<MealSearchResult[]>([]);

const calcHandler = () => {
  if (!store.currentUser) return;
  MealsService.getMeal(store.currentUser._id).then((res) => {
    results.value = res.data;
  });
};
</script>

<template>
  <section class="MealsPage flex flex-col gap-3 mt-4">
    <Transition name="fade" mode="out-in">
      <p v-if="store.currentUser">
        Пользователь: <b>{{ store.currentUser.name }} ({{ store.currentUser._id }})</b>
      </p>
      <p v-else>Пользователь не загружен</p>
    </Transition>

    <Button class="w-60 my-3" size="sm" @click="calcHandler" :disabled="!store.currentUser">
      Подобрать рецепт
    </Button>

    <Transition name="transform">
      <div class="mt-4" v-if="results.length > 0">
        <sup>Чем меньше score, тем лучше</sup>
        <p class="py-2" v-for="result in results">
          – {{ result.recipe.name }} | <kbd>{{ result.score.toFixed(4) }}</kbd>
        </p>
      </div>
    </Transition>
  </section>
</template>
