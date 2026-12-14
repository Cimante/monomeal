<script setup lang="ts">
import { shallowRef, reactive } from 'vue';
import type { Recipe } from '@/types/Recipe';
import { useUserStore } from '@/store/userStore';
import MealsService from '@/services/Meals';
import { Button, ToggleGroup, ToggleGroupItem, Input, Label } from '@/components/ui';

interface MealSearchResult {
  recipe: Recipe;
  score: number;
}

const store = useUserStore();
const results = shallowRef<MealSearchResult[]>([]);

const calcHandler = () => {
  if (!store.currentUser) return;
  MealsService.getMeal(store.currentUser._id).then((res) => {
    results.value = res.data;
  });
};

const filters = reactive({
  mealType: 'Завтрак',
  time: 60
});

const mealTypeSelect = ['Завтрак', 'Обед', 'Ужин', 'Перекус'];
</script>

<template>
  <section class="MealsPage flex flex-col gap-3 mt-4">
    <Transition name="fade" mode="out-in">
      <p v-if="store.currentUser">
        Пользователь: <b>{{ store.currentUser.name }} ({{ store.currentUser._id }})</b>
      </p>
      <p v-else>Пользователь не загружен</p>
    </Transition>

    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <Label>Тип</Label>
        <ToggleGroup variant="outline" v-model="filters.mealType">
          <ToggleGroupItem v-for="type in mealTypeSelect" :key="type" :value="type">
            {{ type }}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div class="flex flex-col gap-1 w-70">
        <Label>Время приготовления, не более</Label>
        <Input v-model="filters.time" :min="0" :max="240" />
      </div>
    </div>

    <Button class="w-60 my-3" size="sm" @click="calcHandler" :disabled="!store.currentUser">
      Подобрать рецепт
    </Button>

    <Transition name="transform">
      <div class="mt-4" v-if="results.length > 0">
        <sub>Чем меньше score, тем лучше</sub>
        <p class="py-2" v-for="result in results">
          – {{ result.recipe.name }} | <samp class="text-sm">{{ result.score.toFixed(4) }}</samp>
        </p>
      </div>
    </Transition>
  </section>
</template>
