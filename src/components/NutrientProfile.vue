<script setup lang="ts">
import type { INutrientsAmount, INutrientAmount } from '@/types/Nutrient';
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

type TProfileGrouped = {
  [key: string]: any;
};

const profileGrouped = ref<TProfileGrouped>({});

const electrolytes = computed(() => ({
  sodium: profile.value['Натрий']?.amount || 0,
  potassium: profile.value['Калий']?.amount || 0
}));

const nutrientTypesDict: Record<string, string> = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  lipid_vit: 'Жирорастворимые витамины',
  aqua_vit: 'Водорастворимые витамины',
  minerals: 'Минералы'
};

const calculate = (list: TNewItem[]) => {
  profile.value = list.reduce((acc: INutrientsAmount, curr: TNewItem) => {
    const multiplier = curr.amount / 100;
    const targetIngredient = iStore.ingredients.find((i) => i._id === curr._id);

    if (targetIngredient) {
      Object.keys(targetIngredient.nutrients).forEach((nutrientName: string) => {
        if (nutrientName in acc) {
          acc[nutrientName].amount += targetIngredient.nutrients[nutrientName].amount * multiplier;
        } else {
          const nutrient = nStore.nutrients.find((n) => n.name === nutrientName);
          acc[nutrientName] = {
            amount: targetIngredient.nutrients[nutrientName].amount * multiplier,
            _id: targetIngredient.nutrients[nutrientName]._id,
            type: nutrient?.type
          };
        }
      });
    }
    return acc;
  }, {});

  profileGrouped.value = Object.groupBy(
    Object.entries(profile.value),
    (entry: [string, INutrientAmount]) => {
      const [_, value] = entry;
      return value.type || 'unknown';
    }
  );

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

watch(
  [storage, () => iStore.ingredients, () => nStore.nutrients],
  ([list, ingredients, nutrients]) => {
    if (!ingredients.length || !nutrients.length) return;
    calculate(list);
  },
  {
    deep: true
  }
);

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
    <div v-if="Object.keys(profile).length > 0" class="NutrientList">
      <div v-for="key in Object.keys(profileGrouped)" :key="key" class="NutrientList__group">
        <h4 class="b-heading">{{ nutrientTypesDict[key] }}</h4>
        <div
          v-for="nutrient in profileGrouped[key]"
          :key="nutrient"
          class="NutrientList__group-item"
        >
          <Meter :min="0" :max="getDailyRates[nutrient[0]] ?? 0" :value="nutrient[1].amount">
            <template #title>
              <span class="b-text">{{ nutrient[0] }}:&nbsp;</span>
              <span class="b-text--secondary">{{ formatter(nutrient[1].amount) }}</span>
            </template>
          </Meter>
        </div>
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
    padding: 0.5rem 0;

    &__group {
      margin-bottom: 2rem;
      break-inside: avoid;

      .b-heading {
        margin-bottom: 0.5rem;
      }
    }

    &__group-item {
      margin-bottom: 0.5rem;
    }
  }
}
</style>
