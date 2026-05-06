<script setup lang="ts">
/**
 * TODO: Оптимизировать calcRecipeProfile
 */

import type { TFilledIngredient, IIngredientAmount } from '@/types/Ingredient';
import type { INutrient } from '@/types/Nutrient';
import { ref, onBeforeMount, watch, computed } from 'vue';
import { useStore } from '@/store/nutrientStore';
import Meter from '@/components/meters/Meter.vue';

interface ICurrentNutrient extends INutrient {
  recipeAmount: number;
}

const props = defineProps({
  data: {
    type: Array<TFilledIngredient>,
    required: true
  }
});

const nutrientStore = useStore();
const data = ref<ICurrentNutrient[] | null>();
const nutrientTypesDict = {
  amino: 'Аминокислоты',
  macro: 'Макронутриенты',
  lipid_vit: 'Жирорастворимые витамины',
  aqua_vit: 'Водорастворимые витамины',
  minerals: 'Минералы'
};

onBeforeMount(() => {
  nutrientStore.loadNutrients();
});

const calcRecipeProfile = (init: Array<TFilledIngredient>) => {
  if (!nutrientStore.nutrients.length) return [];

  const base = nutrientStore.nutrients.map((n) => ({
    ...n,
    recipeAmount: 0
  }));

  const res = init.map((d) => {
    if (!d.nutrients) return d;

    const entries = Object.entries(d.nutrients).map(([key, value]) => [
      key,
      { amount: value.amount * (d.amount / 100) }
    ]);

    return Object.fromEntries(entries);
  });

  res.map((r) => {
    Object.entries(r).forEach(([key, n]) => {
      const target = base?.findIndex((d) => d.name === key);

      if (base && target !== undefined) {
        base[target].recipeAmount += n.amount;
      }
    });
  });

  return base;
};

const profileGrouped = computed(() => {
  if (!data.value) return {};
  return Object.groupBy(data.value, (d, idx) => {
    return d.type;
  });
});

const amountFormat = new Intl.NumberFormat('ru-RU', {
  style: 'decimal',
  maximumFractionDigits: 2
});

watch(
  [() => props.data, () => nutrientStore.nutrients],
  ([init]) => {
    if (!nutrientStore.nutrients.length) return;
    data.value = calcRecipeProfile(init);
  },
  {
    deep: true,
    immediate: true
  }
);
</script>

<template>
  <section class="RecipeProfile">
    <h3 class="b-heading">Профиль рецепта</h3>

    <div class="profile-groups" v-for="(group, key, idx) in profileGrouped" :key="key + idx">
      <h4 class="b-heading">
        {{ nutrientTypesDict[key] }}
      </h4>
      <ul>
        <li v-for="item in group" :key="item.name">
          <Meter :min="0" :max="Number(item.daily_rate)" :value="item.recipeAmount">
            <template #title>
              <span>{{ item.name }}:&nbsp;</span>
              <span class="b-text--secondary">
                {{ amountFormat.format(item.recipeAmount) }} {{ item.units }}
              </span>
            </template>
          </Meter>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.RecipeProfile {
  padding: 0 1rem;
  & > .b-heading {
    margin: 1.5rem 0;
  }

  .profile-groups ul {
    columns: 2;
    column-gap: 1rem;
    padding: 0;
    list-style: none;
    margin: 0.6rem 0 2rem 0;

    li {
      margin-bottom: 0.375rem;

      .Meter {
        break-inside: avoid;
      }
    }
  }
}
</style>
