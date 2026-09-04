<script setup lang="ts">
import type { INutrientsAmount, INutrientAmount, TNutrientType, INutrient } from '@/types/Nutrient';
import { watch, ref, onMounted, computed, useTemplateRef, nextTick } from 'vue';
import { useStore as ingredientStore } from '@/store/ingredientStore';
import { useStore as nutrientStore } from '@/store/nutrientStore';
import { useStore as userStore } from '@/store/userStore';
import { useLocalStorage } from '@vueuse/core';
import { Divider } from 'primevue';

import sodiumPotassium from '@/components/meters/sodiumPotassium.vue';
import Meter from '@/components/meters/RangeMeter.vue';
import { translateNutrientType } from '@/ext/dicts';
import useDailyRates from '@/composables/useDailyRates';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

const iStore = ingredientStore();
const nStore = nutrientStore();
const uStore = userStore();

onMounted(() => {
  iStore.loadIngredients();
  nStore.loadNutrients();
});

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const profile = ref<INutrientsAmount>({});
const balances = ref<Record<string, { min: number; max: number }>>({
  creatine: {
    min: 0,
    max: 0
  },
  bcaa: {
    min: 0,
    max: 0
  }
});

const MetersArray = useTemplateRef('MetersArray');
const rate = ref({
  min: 0,
  max: 0
});

const getRate = () => {
  if (!MetersArray.value) return 0;
  const v = MetersArray.value?.reduce(
    (acc, curr) => {
      acc.min += Number(curr?.percentScale.min);
      acc.max += Number(curr?.percentScale.max);
      return acc;
    },
    {
      min: 0,
      max: 0
    }
  );
  return {
    min: v.min / MetersArray.value.length,
    max: v.max / MetersArray.value.length
  };
};

type TProfileGrouped = Partial<Record<TNutrientType | 'unknown', [string, INutrientAmount][]>>;
const profileGrouped = ref<TProfileGrouped>({});

const electrolytes = computed(() => ({
  sodium: {
    min: profile.value['Натрий']?.amount.min || 0,
    max: profile.value['Натрий']?.amount.max || 0
  },
  potassium: {
    min: profile.value['Калий']?.amount.min || 0,
    max: profile.value['Калий']?.amount.max || 0
  }
}));

const convertAmountToRange = (
  amount: INutrientAmount['amount']
): { min: number | null; max: number | null } => {
  if (typeof amount === 'number') {
    return {
      min: amount,
      max: amount
    };
  } else {
    return amount;
  }
};

const calculate = (list: TNewItem[]) => {
  profile.value = list.reduce((acc: INutrientsAmount, curr: TNewItem) => {
    const multiplier = curr.amount / 100;
    const targetIngredient = iStore.ingredients.find((i) => i._id === curr._id);

    if (targetIngredient) {
      Object.entries(targetIngredient.nutrients).forEach(([nutrientName, nutrientData]) => {
        const nutrientAmount = convertAmountToRange(nutrientData.amount);
        if (nutrientName in acc) {
          let resultAmount = acc[nutrientName].amount;

          if (resultAmount.min === null) {
            resultAmount.min = nutrientAmount.min;
          } else {
            resultAmount.min += nutrientAmount.min ? nutrientAmount.min * multiplier : 0;
          }

          if (resultAmount.max !== null) {
            resultAmount.max += nutrientAmount.max ? nutrientAmount.max * multiplier : 0;
          } else {
            resultAmount.max = nutrientAmount.max;
          }

          acc[nutrientName].amount = resultAmount;
        } else {
          const nutrient = nStore.nutrients.find((n) => n._id === nutrientData._id);
          acc[nutrientName] = {
            amount: {
              min: nutrientAmount.min ? nutrientAmount.min * multiplier : null,
              max: nutrientAmount.max ? nutrientAmount.max * multiplier : null
            },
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
      return value.type || 'other';
    }
  );

  calcBalances();
  nextTick(() => {
    Object.assign(rate.value, getRate());
  });
};

const calcBalances = () => {
  balances.value.creatine = calcCreatineBalance();
  balances.value.bcaa = calcBCAABalance();
};

const calcCreatineBalance = () => {
  let creatineMin = [
    profile.value['Глицин']?.amount?.min,
    profile.value['Аргинин']?.amount?.min,
    profile.value['Метионин']?.amount?.min
  ]
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  let creatineMax = [
    profile.value['Глицин']?.amount?.max,
    profile.value['Аргинин']?.amount?.max,
    profile.value['Метионин']?.amount?.max
  ]
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  return { min: creatineMin, max: creatineMax };
};

const calcBCAABalance = () => {
  let bcaaMin = [
    profile.value['Лейцин']?.amount?.min,
    profile.value['Изолейцин']?.amount?.min,
    profile.value['Валин']?.amount?.min
  ]
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  let bcaaMax = [
    profile.value['Лейцин']?.amount?.max,
    profile.value['Изолейцин']?.amount?.max,
    profile.value['Валин']?.amount?.max
  ]
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  return { min: bcaaMin, max: bcaaMax };
};

watch(
  [storage, () => iStore.ingredients, () => nStore.nutrients],
  ([list, ingredients, nutrients]) => {
    if (!ingredients.length || !nutrients.length) return;
    calculate(list);
    if (nutrients.length > 0) {
      setDailyRates(nutrients);
    }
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

const dailyRates = ref<Record<string, INutrientAmount['amount']>>();
const setDailyRates = (nutrients: INutrient[]) => {
  dailyRates.value = Object.entries(nutrients).reduce(
    (acc: Record<string, INutrientAmount['amount']>, [_, data]) => {
      if (uStore.currentUser) {
        const rates = useDailyRates(uStore.currentUser, data);
        acc[data.name] = rates.relevant;
      } else {
        acc[data.name] = {
          min: data.daily_rate.fixed,
          max: data.daily_rate.fixed
        };
      }

      return acc;
    },
    {}
  );
};
</script>

<template>
  <section class="NutrientProfile">
    <div>
      <Meter :range="{ min: 0, max: 100 }" :value="rate">
        <template #title>
          <h4 class="b-heading rate-title">Общий рейтинг</h4>
        </template>
      </Meter>
      <br />
    </div>

    <div v-if="Object.keys(profile).length > 0 && dailyRates" class="NutrientList">
      <div v-for="key in Object.keys(profileGrouped)" :key="key" class="NutrientList__group">
        <h4 class="b-heading">{{ translateNutrientType(key) }}</h4>
        <Meter
          v-for="nutrient in profileGrouped[key as TNutrientType]"
          :key="nutrient[1]._id"
          :range="{
            min: 0,
            max: dailyRates[nutrient[0]].max
          }"
          :value="nutrient[1].amount"
          ref="MetersArray"
          class="NutrientList__group-item"
        >
          <template #title>
            <span class="b-text">{{ nutrient[0] }}&nbsp;</span>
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
          {{ formatter(balances.creatine.min) }} – {{ formatter(balances.creatine.max) }} мг
        </li>
        <li>
          <span class="b-text--secondary">BCAA:</span>
          {{ formatter(balances.bcaa.min) }} – {{ formatter(balances.bcaa.max) }} мг
        </li>
        <li>
          <sodiumPotassium
            :sodium="electrolytes.sodium.min"
            :potassium="electrolytes.potassium.min"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.NutrientProfile {
  .rate-title {
    line-height: 1.4;
  }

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
