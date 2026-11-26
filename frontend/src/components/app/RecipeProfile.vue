<script setup lang="ts">
import type { TFilledIngredient } from '@/types/Ingredient';
import type { INutrient, TNutrientType } from '@/types/Nutrient';
import { ref, onBeforeMount, computed, watch } from 'vue';
import { useStore } from '@/store/nutrientStore';
import Meter from '@/components/meters/RangeMeter.vue';
import { nutrientTypeDict } from '@/ext/dicts';

type TAmount = {
  min: number | null;
  max: number | null;
};

interface TNutrientSummary {
  [key: string]: {
    min: number | null;
    max: number | null;
    _id: string;
  };
}

interface IIngredientProfile {
  name: string;
  _id: string;
  units: string;
  type: TNutrientType;
  nutrientTotalAmount: TAmount;
  daily_rate: INutrient['daily_rate'];
}

const props = defineProps({
  data: {
    type: Array<TFilledIngredient>,
    required: true
  },
  servings: {
    type: Number,
    default: 1
  }
});

const nutrientStore = useStore();
const recipeNutrientsPerServing = ref<IIngredientProfile[]>([]);

const amountRound = (amount: number) => {
  return Number(amount.toFixed(3));
};

// Считает диапазоны нутриентов одного игредиента
const calcAmount = (ingredient: TFilledIngredient): TNutrientSummary => {
  return Object.entries(ingredient.nutrients).reduce((acc, [key, data]) => {
    const amount: TAmount = {
      min: null,
      max: null
    };
    const ingredientAmount = ingredient.amount / 100 / props.servings;

    if (typeof data.amount === 'number') {
      amount.min = data.amount * ingredientAmount;
    } else if (typeof data.amount === 'object') {
      amount.min = data.amount.min ? data.amount.min * ingredientAmount : 0;
      amount.max = data.amount.max ? data.amount.max * ingredientAmount : 0;
    }

    return {
      ...acc,
      [key]: {
        ...amount,
        _id: data._id
      }
    };
  }, {});
};

// Из массива ингредиентов получаем список диапазонов нутриентов
const calcRecipeProfile = (ingredients: Array<TFilledIngredient>): IIngredientProfile[] => {
  const sum = ingredients.reduce((acc: TNutrientSummary, curr) => {
    const summary: TNutrientSummary = calcAmount(curr);

    Object.entries(summary).forEach(([key, value]) => {
      if (!acc[key]) {
        acc[key] = { ...value };
      } else {
        if (value.min !== null && acc[key].min !== null) acc[key].min = acc[key].min + value.min;
        if (value.max !== null && acc[key].max !== null) acc[key].max = acc[key].max + value.max;
      }
    });

    return acc;
  }, {});

  const result = Object.entries(sum).map(([_, data]) => {
    const n = nutrientStore.getNutrientById(data._id);

    return {
      _id: data._id,
      name: n?.name ?? '',
      nutrientTotalAmount: {
        min: data.min ? amountRound(data.min) : null,
        max: data.max ? amountRound(data.max) : null
      },
      type: n?.type,
      units: n?.units,
      daily_rate: n?.daily_rate
    };
  });

  return result;
};

const profileGrouped = computed(() => {
  if (!recipeNutrientsPerServing.value || Object.keys(recipeNutrientsPerServing.value).length === 0)
    return null;
  return Object.groupBy(recipeNutrientsPerServing.value, (d, idx) => {
    return d.type;
  });
});

onBeforeMount(() => {
  nutrientStore.loadNutrients().then(() => {
    recipeNutrientsPerServing.value = calcRecipeProfile(props.data);
  });
});

watch(
  () => props.servings,
  () => {
    recipeNutrientsPerServing.value = calcRecipeProfile(props.data);
  }
);

defineExpose({
  recipeNutrientsPerServing
});
</script>

<template>
  <section class="RecipeProfile">
    <h3 class="b-heading">Нутриентный профиль рецепта на порцию</h3>
    <template v-if="profileGrouped">
      <div class="profile-groups" v-for="(group, key, idx) in profileGrouped" :key="key + idx">
        <h4 class="b-heading">
          {{ nutrientTypeDict[key] }}
        </h4>
        <ul>
          <li v-for="item in group" :key="item.name">
            <Meter
              :range="{ min: 0, max: item.daily_rate?.fixed }"
              :value="item.nutrientTotalAmount"
            >
              <template #title>
                <span>{{ item.name }}:&nbsp;</span>
              </template>
              <template #units>
                <span>{{ item.units }}</span>
              </template>
            </Meter>
          </li>
        </ul>
      </div>
    </template>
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
      margin-bottom: 0.25rem;

      .Meter {
        break-inside: avoid;
      }
    }
  }
}
</style>
