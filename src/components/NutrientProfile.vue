<script setup lang="ts">
import { watch, ref, onMounted, computed } from 'vue';
import { useStore } from '@/store/ingredientStore';
import { useLocalStorage } from '@vueuse/core';
import { Divider } from 'primevue';

import sodiumPotassium from '@/components/meters/sodiumPotassium.vue';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

type TNutrients = {
  [key: string]: {
    amount: number;
    _id: string;
  };
};

const store = useStore();

onMounted(() => {
  store.loadIngredients();
});

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const profile = ref<TNutrients>({});
const balances = ref({
  creatine: 0,
  bcaa: 0
});

const electrolytes = computed(() => ({
  sodium: profile.value['Натрий']?.amount || 0,
  potassium: profile.value['Калий']?.amount || 0
}));

const calculate = (list: TNewItem[]) => {
  profile.value = list.reduce((acc: TNutrients, curr: TNewItem) => {
    const multiplier = curr.amount / 100;
    const targetIngredient = store.ingredients.find((i) => i._id === curr._id);

    if (targetIngredient) {
      Object.keys(targetIngredient.nutrients).forEach((nutrient) => {
        if (acc[nutrient]) {
          acc[nutrient].amount += targetIngredient.nutrients[nutrient].amount * multiplier;
        } else {
          acc[nutrient] = {
            amount: targetIngredient.nutrients[nutrient].amount * multiplier,
            _id: targetIngredient.nutrients[nutrient]._id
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

watch([storage, () => store.ingredients], ([list, _]) => calculate(list), {
  immediate: true,
  deep: true
});

const format = new Intl.NumberFormat('ru-RU', {
  style: 'decimal',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2
});

const formatter = (num: number) => format.format(num);
</script>

<template>
  <section class="NutrientProfile">
    <div v-if="Object.keys(profile).length > 0" class="NutrientList">
      <ul>
        <li v-for="nutrient in Object.keys(profile)" :key="nutrient">
          <span class="b-text--secondary">{{ nutrient }}:</span>
          {{ formatter(profile[nutrient].amount) }}
        </li>
      </ul>
      <Divider />
      <div>
        <h5 class="b-heading">Производные:</h5>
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
    </div>
    <p v-else class="b-text--nullish">Нет данных</p>
  </section>
</template>

<style lang="scss">
.NutrientProfile {
  .NutrientList {
    margin: 0 auto;
    columns: 3;
    column-gap: 4rem;

    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
  }
}
</style>
