<script setup lang="ts">
import type { Ingredient, IngredientAmount } from '@/types/Ingredient';
import type { NutrientProfile } from '@/types/Nutrient';
import type { RangeAmount } from '@/types/_UtilityTypes';
import { ref, onBeforeMount, computed, watch } from 'vue';
import { useNutrientStore } from '@/store/nutrientStore';
import { useIngredientStore } from '@/store/ingredientStore';
import { useUserStore } from '@/store/userStore';
import Meter from '@/components/meters/RangeMeter.vue';
import { nutrientTypeDict } from '@/ext/dicts';

interface NutrientSummary {
  [key: string]: RangeAmount & {
    _id: string;
  };
}

interface Props {
  data: IngredientAmount[];
  servings: number;
  servingSize?: RangeAmount;
}

const props = defineProps<Props>();

type IngredientExtend = Ingredient & IngredientAmount;

const nutrientStore = useNutrientStore();
const ingredientStore = useIngredientStore();
const userStore = useUserStore();
const recipeNutrientsPerServing = ref<NutrientProfile>({});

const amountRound = (amount: number) => Number(amount.toFixed(3));

// Считает диапазоны нутриентов одного игредиента
const calcAmount = (ingredient: IngredientExtend): NutrientSummary => {
  return Object.entries(ingredient.nutrients).reduce((acc, [key, data]) => {
    const amount: RangeAmount = {
      min: 0,
      max: 0
    };

    const ingredientAmount = {
      min: Number(ingredient.amount.min) / 100 / props.servings,
      max: Number(ingredient.amount.max) / 100 / props.servings
    };

    amount.min = data.amount.min ? data.amount.min * ingredientAmount.min : 0;
    amount.max = data.amount.max ? data.amount.max * ingredientAmount.max : 0;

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
// Где-то по дороге перезаписывается ingredients и пропадает поле amount.
const calcRecipeProfile = (ingredients: Array<IngredientAmount>): NutrientProfile => {
  const sum = ingredients.reduce((acc: NutrientSummary, curr) => {
    const ingredientInfo = ingredientStore.getIngredientById(curr._id);

    const ingredient: IngredientExtend = {
      ...ingredientInfo,
      ...curr
    };

    const summary = calcAmount(ingredient);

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

  const result = Object.entries(sum).reduce((acc: NutrientProfile, [key, data]) => {
    const n = nutrientStore.getNutrientById(data._id);
    acc[key] = {
      _id: data._id,
      amount: {
        min: data.min ? amountRound(data.min) : null,
        max: data.max ? amountRound(data.max) : null
      },
      type: n?.type,
      units: n?.units,
      fullOrder: n.fullOrder
    };
    return acc;
  }, {});

  const resultOrdered = Object.fromEntries(
    Object.entries(result).sort(([keyA, dataA], [keyB, dataB]) => dataA.fullOrder - dataB.fullOrder)
  );

  return resultOrdered;
};

const profileGrouped = computed(() => {
  if (!recipeNutrientsPerServing.value || Object.keys(recipeNutrientsPerServing.value).length === 0)
    return null;
  const result = Object.groupBy(Object.entries(recipeNutrientsPerServing.value), ([_, d]) => {
    return d.type;
  });
  return result;
});

onBeforeMount(() => {
  Promise.all([ingredientStore.loadIngredients(), nutrientStore.loadNutrients()]).then(() => {
    recipeNutrientsPerServing.value = calcRecipeProfile(props.data);
  });
});

watch(
  [() => props.servings, () => props.data],
  () => {
    recipeNutrientsPerServing.value = calcRecipeProfile(props.data);
  },
  {
    deep: true
  }
);

defineExpose({
  recipeNutrientsPerServing
});
</script>

<template>
  <Transition name="fade">
    <section class="RecipeProfile" v-if="userStore.currentUser?.dailyRates">
      <h3 class="text-2xl mt-8 mb-4">
        Нутриентный профиль рецепта на порцию
        <template v-if="props.servingSize && props.servingSize.min && props.servingSize.max">
          <sub class="text-sm b-text--secondary tabular-nums tracking-[-0.25px]">
            <template v-if="props.servingSize.min === props.servingSize.max">
              {{ props.servingSize.min.toFixed(2) }} г
            </template>
            <template v-else>
              {{ props.servingSize.min.toFixed(2) }} – {{ props.servingSize.max.toFixed(2) }} г
            </template>
          </sub>
        </template>
      </h3>
      <template v-if="profileGrouped">
        <div class="profile-groups" v-for="(group, key, idx) in profileGrouped" :key="key + idx">
          <h4 class="text-xl">
            {{ nutrientTypeDict[key] }}
          </h4>
          <ul>
            <li v-for="[name, item] in group" :key="name">
              <Meter
                :range="{
                  min: 0,
                  max: userStore.currentUser?.dailyRates[name].max
                }"
                :value="item.amount"
              >
                <template #title>
                  <span class="text-sm">{{ name }}:&nbsp;</span>
                </template>
                <template #units>
                  <span class="text-sm">{{ item.units }}</span>
                </template>
              </Meter>
            </li>
          </ul>
        </div>
      </template>
    </section>
  </Transition>
</template>

<style lang="scss">
.RecipeProfile {
  padding: 0 1rem;
  & > .b-heading {
    margin: 1.5rem 0;
  }

  .profile-groups ul {
    columns: 3;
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
