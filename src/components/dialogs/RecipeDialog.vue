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
              <IftaLabel class="form-item time">
                <InputNumber id="time" type="text" v-model="state.time" :min="0" fluid />
                <label for="time">Время приготовления, минут</label>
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

            <Divider type="dotted" />
            <div class="form-item form-col">
              <TagList :init="state.labels" @list-change="($event) => (state.labels = $event)">
                <template #title>Метки</template>
              </TagList>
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

  .form-item {
    &.time {
      flex-basis: 30%;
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

  .form-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;

    .form-restore {
      margin-right: auto;
    }
  }
}
</style>
