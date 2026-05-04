<script setup lang="ts">
import type { IRecipe } from '@/types/Recipe';
import { ref, onBeforeMount, useTemplateRef } from 'vue';
import {
  IftaLabel,
  InputText,
  InputNumber,
  SelectButton,
  Button,
  Divider,
  ScrollPanel
} from 'primevue';
import Editor from '@/components/Editor.vue';
import TagList from '@/components/TagList.vue';
import AppliedIngredients from '@/components/AppliedIngredients.vue';
import RecipeProfile from '@/components/RecipeProfile.vue';

const props = defineProps<{
  init?: {
    type: IRecipe;
    default: () => {};
  };
}>();

const emit = defineEmits(['cancel', 'apply']);

const ingredientList = useTemplateRef('ingredientList');

const state = ref<IRecipe>({
  name: '',
  recipe: '',
  type: null,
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
    emit('apply', state.value);
  }
};

onBeforeMount(() => {
  Object.assign(state.value, props.init);
});
</script>

<template>
  <section class="RecipeDialog">
    <ScrollPanel style="height: 640px">
      <div class="form-modal">
        <div class="form-container">
          <div class="form-col col-left">
            <IftaLabel class="form-item">
              <label for="name">Название</label>
              <InputText id="name" type="text" v-model="state.name" fluid />
            </IftaLabel>
            <section class="form-item">
              <Editor v-model="state.recipe" />
            </section>

            <div class="form-item form-col">
              <h5 class="b-heading">Тип блюда</h5>
              <SelectButton
                id="type"
                size="large"
                v-model="state.type"
                :options="['Завтрак', 'Обед', 'Ужин', 'Перекус']"
                fluid
              />
            </div>
            <div class="form-row">
              <IftaLabel class="form-item row-33">
                <InputNumber id="time" type="text" v-model="state.time" :min="0" fluid />
                <label for="time">Время приготовления, минут</label>
              </IftaLabel>

              <div class="form-item row-67">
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

            <div class="form-item form-col">
              <h5 class="b-heading">Метки</h5>
              <TagList></TagList>
            </div>
          </div>
          <Divider layout="vertical" />
          <div class="form-col col-right">
            <AppliedIngredients
              ref="ingredientList"
              :init="state.appliedIngredients"
              @change="(list) => (state.appliedIngredients = list)"
            />
          </div>
        </div>
      </div>

      <Divider />
      <RecipeProfile :data="state.appliedIngredients"></RecipeProfile>
    </ScrollPanel>

    <Divider />
    <section class="form-footer">
      <Button
        v-if="props.init"
        class="form-restore"
        severity="info"
        variant="text"
        rounded
        icon="mdi mdi-restore"
        title="Сбросить изменения"
        @click="restoreHandler"
      ></Button>
      <Button
        label="Отменить"
        class="p-button-secondary"
        severity="secondary"
        @click="emit('cancel')"
      ></Button>
      <Button
        label="Сохранить"
        class="p-button-success"
        severity="success"
        @click="saveHandler"
      ></Button>
    </section>
  </section>
</template>

<style lang="scss">
.RecipeDialog {
  .form-modal {
    height: initial;
    padding: 0 1rem;
  }

  .difficulty-btns {
    height: 100%;
  }

  .ingredients-table {
    min-height: 0;
    overflow: scroll;
  }

  .form-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
}
</style>
