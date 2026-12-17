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
  ToggleGroupItem,
  ScrollArea
} from '@/components/ui';
import Editor from '@/components/app/QuillEditor.vue';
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
  servings: 1,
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
  }
  if (recipeProfileRef.value) {
    const perServing = Object.entries(recipeProfileRef.value.recipeNutrientsPerServing);
    state.value.nutrients = perServing.reduce((acc: NutrientProfile, [key, curr]) => {
      acc[key] = {
        _id: curr._id,
        amount: curr.amount,
        type: curr.type,
        units: curr.units,
        fullOrder: curr.fullOrder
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
        acc.min = Number(acc.min) + Number(curr.amount.min);
        acc.max = Number(acc.max) + Number(curr.amount.max);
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
  } else {
    return {
      min: null,
      max: null
    };
  }
});

const ingredientListUpdate = (list: IngredientAmount[]) => {
  state.value.ingredients = list;
};

onBeforeMount(() => {
  Object.assign(state.value, props.init);
});
</script>

<template>
  <section class="RecipeDialog flex flex-col gap-2">
    <ScrollArea class="h-170">
      <div class="grid grid-cols-[1fr_auto_1fr] min-w-0 min-h-0 size-full gap-2">
        <div class="flex flex-col h-full min-h-0">
          <div class="flex gap-2 w-full items-end mb-2">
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
          <Editor
            class="h-100"
            v-model="state.description"
            placeholder="Здесь описание рецепта по шагам"
          />
          <div class="flex items-end mt-2 gap-2">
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
          <TagList class="mt-2" v-model="state.labels" allowedFor="recipe">
            <template #title>Метки</template>
          </TagList>
        </div>
        <Separator orientation="vertical" />
        <IngredientsList
          ref="ingredientList"
          :init="state.ingredients"
          @update:list="ingredientListUpdate($event)"
        />
      </div>
      <Separator class="my-2" />
      <RecipeProfile
        ref="recipeProfileRef"
        :data="state.ingredients"
        :servings="state.servings"
        :servingSize="servingSize"
      ></RecipeProfile>
    </ScrollArea>

    <DialogFooter @apply="saveHandler" @cancel="emit('cancel')" @restore="restoreHandler" />
  </section>
</template>

<style lang="scss">
.RecipeDialog {
  .form-modal {
    grid-template-columns: 1fr auto 1fr;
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

  .ingredients-table {
    min-height: 0;
    overflow: scroll;
  }
}
</style>
