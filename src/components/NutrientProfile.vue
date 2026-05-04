<script setup lang="ts">
import type { INutrientsAmount } from '@/types/Nutrient';
import { watch, ref, onMounted, computed } from 'vue';
import { useStore as ingredientStore } from '@/store/ingredientStore';
import { useStore as nutrientStore } from '@/store/nutrientStore';
import { useLocalStorage } from '@vueuse/core';
import { Divider } from 'primevue';

import sodiumPotassium from '@/components/meters/sodiumPotassium.vue';
import Meter from '@/components/meters/Meter.vue';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

const iStore = ingredientStore();
const nStore = nutrientStore();

onMounted(() => {
  iStore.loadIngredients();
  nStore.loadNutrients();
});

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const profile = ref<INutrientsAmount>({});
const balances = ref({
  creatine: 0,
  bcaa: 0
});

const electrolytes = computed(() => ({
  sodium: profile.value['Натрий']?.amount || 0,
  potassium: profile.value['Калий']?.amount || 0
}));

const calculate = (list: TNewItem[]) => {
  profile.value = list.reduce((acc: INutrientsAmount, curr: TNewItem) => {
    const multiplier = curr.amount / 100;
    const targetIngredient = iStore.ingredients.find((i) => i._id === curr._id);

    if (targetIngredient) {
      Object.keys(targetIngredient.nutrients).forEach((nutrientName: string) => {
        if (nutrientName in acc) {
          acc[nutrientName].amount += targetIngredient.nutrients[nutrientName].amount * multiplier;
        } else {
          acc[nutrientName] = {
            amount: targetIngredient.nutrients[nutrientName].amount * multiplier,
            _id: targetIngredient.nutrients[nutrientName]._id
          };
        }
      });
    }
    return acc;
  }, {});

  calcBalances();
};

const calcBalances = () => {
  balances.value.creatine =
    profile.value['Глицин']?.amount +
    profile.value['Аргинин']?.amount +
    profile.value['Метионин']?.amount;

  balances.value.bcaa =
    profile.value['Лейцин']?.amount +
    profile.value['Изолейцин']?.amount +
    profile.value['Валин']?.amount;
};

watch([storage, () => iStore.ingredients], ([list, _]) => calculate(list), {
  immediate: true,
  deep: true
});

const format = new Intl.NumberFormat('ru-RU', {
  style: 'decimal',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2
});

const formatter = (num: number) => format.format(num);

const getDailyRates = computed(() => {
  return Object.entries(nStore.nutrients).reduce((acc: Record<string, number>, [idx, data]) => {
    acc[data.name] = Number(data.daily_rate);
    return acc;
  }, {});
});
</script>

<template>
  <section class="NutrientProfile">
    <h4 class="b-heading">Основные:</h4>
    <br />
    <div v-if="Object.keys(profile).length > 0" class="NutrientList">
      <div v-for="nutrient in Object.keys(profile)" :key="nutrient">
        <Meter :min="0" :max="getDailyRates[nutrient] ?? 0" :value="profile[nutrient].amount">
          <template #title>
            <span class="b-text--secondary">{{ nutrient }}:&nbsp;</span>
            <span>{{ formatter(profile[nutrient].amount) }}</span>
          </template>
        </Meter>
      </div>
    </div>

    <p v-else class="b-text--nullish">Нет данных</p>
    <Divider />
    <div style="width: 30%">
      <h4 class="b-heading">Производные:</h4>
      <ul>
        <li>
          <span class="b-text--secondary">Креатин:</span>
          {{ formatter(balances.creatine) }} мг
        </li>
        <li>
          <span class="b-text--secondary">BCAA:</span>
          {{ formatter(balances.bcaa) }} мг
        </li>
        <li>
          <sodiumPotassium :sodium="electrolytes.sodium" :potassium="electrolytes.potassium" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.NutrientProfile {
  .NutrientList {
    width: 100%;
    columns: 3;
    column-gap: 1.5rem;

    > div {
      margin-bottom: 0.5rem;
    }
  }
}
</style>
