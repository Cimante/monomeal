<script setup lang="ts">
import type { RangeAmount } from '@/types/_UtilityTypes';
import type { NutrientAmount, NutrientType, NutrientProfile } from '@/types/Nutrient';
import { watch, ref, onMounted, computed, useTemplateRef, nextTick } from 'vue';
import { useIngredientStore } from '@/store/ingredientStore';
import { useNutrientStore } from '@/store/nutrientStore';
import { useUserStore } from '@/store/userStore';
import { useLocalStorage } from '@vueuse/core';
import { Separator } from '@/components/ui/separator';

import Meter from '@/components/meters/RangeMeter.vue';
import sodiumPotassium from '@/components/meters/sodiumPotassium.vue';
import BCAA from '@/components/meters/BCAA.vue';
import { translateNutrientType } from '@/ext/dicts';

type NewItem = {
  _id: string;
  name: string;
  amount: RangeAmount;
};

const props = defineProps<{
  init?: NutrientProfile;
}>();

const iStore = useIngredientStore();
const nStore = useNutrientStore();
const uStore = useUserStore();

onMounted(() => {
  iStore.loadIngredients();
  nStore.loadNutrients();
});

const storage = useLocalStorage<NewItem[]>('meals', [], { mergeDefaults: true });
const profile = ref<NutrientProfile>(props.init || {});
const balances = ref<Record<string, { min: number; max: number }>>({
  creatine: {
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
      acc.max += Number(curr?.percentScale.rawMax);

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

type ProfileGrouped = Partial<Record<NutrientType | 'unknown', [string, NutrientAmount][]>>;
const profileGrouped = ref<ProfileGrouped>({});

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
  amount: NutrientAmount['amount']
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

const calculate = (list: NewItem[]) => {
  profile.value = list.reduce((acc: NutrientProfile, curr: NewItem) => {
    const multiplierMin = (curr.amount.min || 100) / 100;
    const multiplierMax = (curr.amount.max || 100) / 100;
    const targetIngredient = iStore.ingredients.find((i) => i._id === curr._id);

    if (targetIngredient) {
      Object.entries(targetIngredient.nutrients).forEach(([nutrientName, nutrientData]) => {
        const nutrientAmount = convertAmountToRange(nutrientData.amount);
        if (nutrientName in acc) {
          let resultAmount = acc[nutrientName].amount;

          if (resultAmount.min === null) {
            resultAmount.min = nutrientAmount.min;
          } else {
            resultAmount.min += nutrientAmount.min ? nutrientAmount.min * multiplierMin : 0;
          }

          if (resultAmount.max !== null) {
            resultAmount.max += nutrientAmount.max ? nutrientAmount.max * multiplierMax : 0;
          } else {
            resultAmount.max = nutrientAmount.max;
          }

          acc[nutrientName].amount = resultAmount;
        } else {
          const nutrient = nStore.nutrients.find((n) => n._id === nutrientData._id);
          if (!nutrient) {
            console.error(`Нутриент ${nutrientData._id} не найден!`);
            return;
          }
          acc[nutrientName] = {
            amount: {
              min: nutrientAmount.min ? nutrientAmount.min * multiplierMin : null,
              max: nutrientAmount.max ? nutrientAmount.max * multiplierMax : null
            },
            _id: targetIngredient.nutrients[nutrientName]._id,
            type: nutrient.type,
            units: nutrient.units,
            fullOrder: nutrient.fullOrder
          };
        }
      });
    }
    return acc;
  }, {});

  profileGrouping(profile.value);
  derivativeMeters();
};

const profileGrouping = (profile: NutrientProfile) => {
  profileGrouped.value = Object.groupBy(
    Object.entries(profile).sort(
      ([keyA, dataA], [keyB, dataB]) => dataA.fullOrder - dataB.fullOrder
    ),
    (entry: [string, NutrientAmount]) => {
      const [_, value] = entry;
      return value.type || 'other';
    }
  );
};

const derivativeMeters = () => {
  calcBalances();
  nextTick(() => {
    Object.assign(rate.value, getRate());
  });
};

const calcBalances = () => {
  balances.value.creatine = calcCreatineBalance();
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

watch(
  [storage, () => iStore.ingredients, () => nStore.nutrients],
  ([list, ingredients, nutrients]) => {
    if (!ingredients.length || !nutrients.length) return;
    if (!props.init) {
      calculate(list);
    } else {
      profileGrouping(profile.value);
      derivativeMeters();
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

    <div v-if="Object.keys(profileGrouped).length > 0 && uStore.currentUser" class="NutrientList">
      <div v-for="key in Object.keys(profileGrouped)" :key="key" class="NutrientList__group">
        <h4 class="b-heading">{{ translateNutrientType(key) }}</h4>
        <template v-if="uStore.currentUser?.dailyRates">
          <Meter
            v-for="nutrient in profileGrouped[key as NutrientType]"
            :key="nutrient[1]._id"
            :range="{
              min: 0,
              max: uStore.currentUser?.dailyRates[nutrient[0]]?.max || 0
            }"
            :value="nutrient[1].amount"
            ref="MetersArray"
            class="NutrientList__group-item"
          >
            <template #title>
              <span class="b-text">{{ nutrient[0] }}&nbsp;</span>
            </template>
            <template #units>{{ nutrient[1].units }}</template>
          </Meter>
        </template>
        <template v-else>
          <span class="text-xs text-gray-300 dark:text-gray-600">
            ошибка формирования шкалы, нет свойства dailyRates
          </span>
        </template>
      </div>
    </div>

    <p v-else class="b-text--nullish">Нет загруженного профиля</p>
    <Separator class="my-2" />

    <div style="width: 33%; display: flex; flex-direction: column; gap: 1rem">
      <h4 class="b-heading">Производные</h4>
      <div>
        <span class="b-text--secondary">Креатин:</span>
        {{ formatter(balances.creatine.min) }} – {{ formatter(balances.creatine.max) }} мг
      </div>
      <div>
        <BCAA
          :leucine="profile['Лейцин']?.amount"
          :isoleucine="profile['Изолейцин']?.amount"
          :valine="profile['Валин']?.amount"
          :max-range="6000"
        />
      </div>
      <div>
        <sodiumPotassium
          :sodium="electrolytes.sodium.min"
          :potassium="electrolytes.potassium.min"
        />
      </div>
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
