<script setup lang="ts">
import { shallowRef, ref } from 'vue';
import type { TodayMealSearchResult } from '@/types/Meals';
import type { NutrientProfile as INutrientProfile } from '@/types/Nutrient';
import { useUserStore } from '@/store/userStore';
import MealsService from '@/services/Meals';
import RecipesService from '@/services/Recipes';
import NutrientProfile from '@/components/app/NutrientProfile.vue';
import {
  Button,
  Card,
  CardTitle,
  CardFooter,
  CardDescription,
  CardHeader,
  Separator
} from '@/components/ui';

const store = useUserStore();
const results = shallowRef<TodayMealSearchResult>({});
const foundIds = shallowRef<string[]>([]);
const summary = ref<INutrientProfile>({});
const profileReady = shallowRef(false);

const calcHandler = () => {
  if (!store.currentUser) return;
  MealsService.getFullMeal(store.currentUser._id)
    .then((res) => {
      results.value = res;
      return res;
    })
    .then((data) => {
      foundIds.value = Object.entries(data)
        .map(([_, d]) => d?.recipe.id)
        .filter((item) => item !== undefined);
      findRecipes();
    });
};

// Суммируем нутриентные профили найденных рецептов
const findRecipes = () => {
  RecipesService.getRecipesByIds(foundIds.value).then((res) => {
    for (const recipe of res) {
      Object.entries(recipe.nutrients).map(([name, data]) => {
        if (!summary.value[name]) {
          summary.value[name] = { ...data };
        } else {
          if (summary.value[name].amount.min)
            summary.value[name].amount.min += data.amount.min || 0;
          if (summary.value[name].amount.max)
            summary.value[name].amount.max += data.amount.max || 0;
        }
      });
    }

    profileReady.value = true;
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

    <sub v-if="Object.keys(results).length > 0" class="pl-2 mb-2">Чем меньше score, тем лучше</sub>
    <div class="flex gap-1 flex-wrap w-full min-w-0">
      <Card
        v-for="(item, key) in results"
        :key="item?.recipe.id"
        class="px-2 pt-4 pb-2 gap-4 grow basis-2xs"
      >
        <CardHeader class="px-2">
          <CardTitle class="text-pretty">
            {{ item?.recipe.name || '<Не найдено>' }}
          </CardTitle>
          <CardDescription>{{ key }}</CardDescription>
        </CardHeader>
        <CardFooter class="px-2 mt-auto">
          <span class="text-lg font-bold tabular-nums">{{ item?.score.toFixed(4) }}</span>
        </CardFooter>
      </Card>
    </div>

    <Separator />
    <NutrientProfile v-if="profileReady" :init="summary" />
  </section>
</template>
