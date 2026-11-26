<script setup lang="ts">
import type { IRecipe } from '@/types/Recipe';
import { ref, onBeforeMount, useTemplateRef, computed } from 'vue';
import { IftaLabel, InputText, InputNumber, SelectButton } from 'primevue';
import { Separator } from '@/components/ui';
import Editor from '@/components/app/TextEditor.vue';
import TagList from '@/components/app/TagList.vue';
import AppliedIngredients from '@/components/app/AppliedIngredients.vue';
import RecipeProfile from '@/components/app/RecipeProfile.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

const props = defineProps<{
  init?: {
    type: IRecipe;
    default: () => {};
  };
}>();

const emit = defineEmits(['cancel', 'apply']);

const ingredientList = useTemplateRef('ingredientList');
const recipeProfileRef = useTemplateRef('recipeProfileRef');

const state = ref<IRecipe>({
  name: '',
  recipe: '',
  type: null,
  servings: 0,
  servingSize: 0,
  time: 0,
  difficulty: null,
  appliedIngredients: [],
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

const restoreHandler = () => {
  Object.assign(state.value, props.init);
};

const saveHandler = () => {
  if (ingredientList.value) {
    state.value.servingSize = servingSize.value;
  }
  if (recipeProfileRef.value) {
    state.value.recipeNutrientsPerServing = recipeProfileRef.value.recipeNutrientsPerServing;
  }

  emit('apply', state.value);
};

const servingSize = computed(() => {
  if (state.value.servings) {
    return (
      state.value.appliedIngredients.reduce((acc, curr) => (acc += curr.amount), 0) /
      state.value.servings
    );
  } else return 0;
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
            <div class="form-col">
              <IftaLabel class="form-item">
                <label for="name">Название</label>
                <InputText id="name" type="text" v-model="state.name" fluid />
              </IftaLabel>
              <div class="form-item form-col">
                <SelectButton
                  id="type"
                  size="large"
                  v-model="state.type"
                  :options="['Завтрак', 'Обед', 'Ужин', 'Перекус']"
                  fluid
                />
              </div>
              <section class="form-item">
                <Editor v-model="state.recipe" placeholder="Здесь описание рецепта по шагам" />
              </section>
              <div class="form-row">
                <IftaLabel class="form-item servings">
                  <InputNumber
                    id="servings"
                    type="text"
                    v-model="state.servings"
                    :min="0"
                    :max="100"
                    fluid
                  />
                  <label for="servings">Количество порций</label>
                </IftaLabel>

                <IftaLabel class="form-item time">
                  <InputNumber
                    id="time"
                    type="text"
                    v-model="state.time"
                    :min="0"
                    fluid
                    suffix="&nbsp;мин."
                  />
                  <label for="time">Время приготовления</label>
                </IftaLabel>

                <div class="form-item difficulty">
                  <SelectButton
                    class="difficulty-btns"
                    id="type"
                    v-model="state.difficulty"
                    :options="difficultyOptions"
                    optionLabel="name"
                    optionValue="value"
                    fluid
                  />
                </div>
              </div>

              <Separator class="my-2" />
              <div class="form-item form-col">
                <TagList :init="state.labels" @list-change="($event) => (state.labels = $event)">
                  <template #title>Метки</template>
                </TagList>
              </div>
            </div>
            <Separator orientation="vertical" />
            <div class="form-col">
              <AppliedIngredients
                ref="ingredientList"
                :init="state.appliedIngredients"
                @change="
                  (list) => {
                    state.appliedIngredients = list;
                  }
                "
              />
            </div>
          </div>
          <Separator class="my-2" />
          <RecipeProfile
            ref="recipeProfileRef"
            :data="state.appliedIngredients"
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
