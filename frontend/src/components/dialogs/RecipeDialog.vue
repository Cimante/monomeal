<script setup lang="ts">
import type { Recipe, CreateRecipe } from '@/types/Recipe';
import type { IngredientAmount } from '@/types/Ingredient';
import type { NutrientProfile } from '@/types/Nutrient';
import type { RangeAmount } from '@/types/_UtilityTypes';
import { ref, onBeforeMount, useTemplateRef, computed } from 'vue';
import {
  Separator,
  Input,
  Label,
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  ToggleGroup,
  ToggleGroupItem
} from '@/components/ui';
import Editor from '@/components/app/TextEditor.vue';
import TagList from '@/components/app/TagList.vue';
import IngredientsList from '@/components/app/IngredientsList.vue';
import RecipeProfile from '@/components/app/RecipeProfile.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

const props = defineProps<{
  init?: {
    type: Recipe;
    default: () => {};
  };
}>();

const emit = defineEmits(['cancel', 'apply']);

const ingredientListRef = useTemplateRef('ingredientList');
const recipeProfileRef = useTemplateRef('recipeProfileRef');

const state = ref<CreateRecipe>({
  name: '',
  description: '',
  type: null,
  servings: 0,
  servingSize: {
    min: 0,
    max: 0
  },
  time: 0,
  difficulty: null,
  ingredients: [],
  nutrients: {},
  labels: []
});

const difficultyOptions = [
  {
    name: 'Легкий',
    value: 1
  },
  {
    name: 'Средний',
    value: 2
  },
  {
    name: 'Сложный',
    value: 3
  }
];

const recipeTypeOptions = ['Завтрак', 'Обед', 'Ужин', 'Перекус'];

const restoreHandler = () => {
  Object.assign(state.value, props.init);
};

const saveHandler = () => {
  if (ingredientListRef.value) {
    state.value.servingSize = servingSize.value;
    state.value.ingredients = ingredientListRef.value.list;
  }
  if (recipeProfileRef.value) {
    const perServing = Object.entries(recipeProfileRef.value.recipeNutrientsPerServing);
    state.value.nutrients = perServing.reduce((acc: NutrientProfile, [key, curr]) => {
      acc[key] = {
        _id: curr._id,
        amount: curr.amount,
        type: curr.type,
        units: curr.units
      };
      return acc;
    }, {});
  }

  emit('apply', state.value);
};

const servingSize = computed(() => {
  if (state.value.servings) {
    const ingredientsAmount = state.value.ingredients.reduce(
      (acc: RangeAmount, curr: IngredientAmount) => {
        acc.min ? (acc.min += Number(curr.amount.min)) : Number(curr.amount.min);
        acc.max ? (acc.max += Number(curr.amount.max)) : Number(curr.amount.max);
        return acc;
      },
      {
        min: 0,
        max: 0
      }
    );
    return {
      min: Number(ingredientsAmount.min) / state.value.servings,
      max: Number(ingredientsAmount.max) / state.value.servings
    };
    // return (
    //   state.value.ingredients.reduce((acc, curr) => (acc += curr.amount), 0) / state.value.servings
    // );
  } else
    return {
      min: null,
      max: null
    };
});

onBeforeMount(() => {
  Object.assign(state.value, props.init);
});
</script>

<template>
  <section class="RecipeDialog">
    <ScrollArea style="height: 640px">
      <ScrollAreaViewport>
        <ScrollAreaContent>
          <div class="form-modal">
            <div class="flex flex-col gap-3">
              <div class="flex gap-2 w-full items-end">
                <div class="flex flex-col gap-1 grow">
                  <Label for="name" class="pl-1">Название</Label>
                  <Input id="name" v-model="state.name" />
                </div>
                <div class="flex flex-col gap-1 shrink">
                  <Label for="type" class="pl-1">Тип рецепта</Label>
                  <ToggleGroup
                    variant="outline"
                    id="type"
                    v-model="state.type"
                    class="flex justify-between"
                  >
                    <ToggleGroupItem v-for="item in recipeTypeOptions" :key="item" :value="item">
                      {{ item }}
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </div>
              <section class="form-item">
                <Editor
                  v-model="state.description"
                  height="28rem"
                  placeholder="Здесь описание рецепта по шагам"
                />
              </section>
              <div class="form-row flex items-end">
                <div class="flex flex-col gap-1">
                  <Label for="servings" class="pl-1">Порций</Label>
                  <NumberField v-model="state.servings" :min="0" :step="1" disableWheelChange>
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput />
                      <NumberFieldIncrement />
                    </NumberFieldContent>
                  </NumberField>
                </div>
                <div class="flex flex-col gap-1">
                  <Label for="servings" class="pl-1">Время, мин</Label>
                  <NumberField v-model="state.time" :min="0" :step="1" disableWheelChange>
                    <NumberFieldContent>
                      <NumberFieldDecrement />
                      <NumberFieldInput />
                      <NumberFieldIncrement />
                    </NumberFieldContent>
                  </NumberField>
                </div>

                <div class="flex flex-col gap-1 grow">
                  <Label for="difficulty" class="pl-1">Сложность рецепта</Label>
                  <ToggleGroup
                    variant="outline"
                    id="difficulty"
                    class="w-full"
                    v-model="state.difficulty"
                  >
                    <ToggleGroupItem
                      v-for="opt in difficultyOptions"
                      :key="opt.name"
                      :value="opt.value"
                      class="grow"
                    >
                      {{ opt.name }}
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </div>
              <div class="form-item form-col">
                <TagList :init="state.labels" @list-change="($event) => (state.labels = $event)">
                  <template #title>Метки</template>
                </TagList>
              </div>
            </div>
            <Separator orientation="vertical" />
            <div class="form-col">
              <IngredientsList ref="ingredientList" :init="state.ingredients" />
            </div>
          </div>
          <Separator class="my-2" />
          <RecipeProfile
            ref="recipeProfileRef"
            :data="state.ingredients"
            :servings="state.servings"
          ></RecipeProfile>
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical">
        <ScrollAreaHandle />
      </ScrollAreaScrollbar>
    </ScrollArea>

    <Separator class="my-2" />
    <DialogFooter @apply="saveHandler" @cancel="emit('cancel')" @restore="restoreHandler" />
  </section>
</template>

<style lang="scss">
.RecipeDialog {
  .form-modal {
    grid-template-columns: 1fr auto 1fr;
    height: initial;
  }

  .form-item {
    &.servings,
    &.time {
      flex-basis: 25%;
    }
    &.difficulty {
      flex-basis: 50%;
    }
  }

  .difficulty-btns {
    height: 100%;
  }

  .ingredients-table {
    min-height: 0;
    overflow: scroll;
  }
}
</style>
