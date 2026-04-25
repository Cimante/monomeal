<script setup lang="ts">
import type { IRecipe } from '@/types/Recipe';
import { reactive } from 'vue';
import { IftaLabel, InputText, InputNumber, SelectButton, Button } from 'primevue';
import Editor from '@/components/Editor.vue';
import TagList from '@/components/TagList.vue';

const props = defineProps<{
  init?: {
    type: IRecipe;
    default: () => {};
  };
}>();

const emit = defineEmits(['cancel', 'apply']);

const state = reactive({
  name: '',
  recipe: '',
  type: '', // 'breakfast', 'lunch', 'dinner', 'supper'
  time: 0,
  difficulty: 0, // 0-4
  appliedIngredients: [],
  labels: []
});

const restoreHandler = () => {
  Object.assign(state, props.init);
};

const applyHandler = () => {
  emit('apply', state);
};
</script>

<template>
  <section class="RecipeDialog form-modal">
    <IftaLabel class="form-item">
      <label for="name">Название</label>
      <InputText id="name" type="text" v-model="state.name" fluid />
    </IftaLabel>
    <section class="form-item">
      <Editor v-model="state.recipe" />
    </section>

    <div class="form-item">
      <h5 class="b-heading">Тип блюда</h5>
      <SelectButton
        id="type"
        v-model="state.type"
        :options="['Завтрак', 'Обед', 'Ужин', 'Перекус']"
        fluid
      />
    </div>
    <div class="form-row">
      <IftaLabel class="form-item">
        <InputNumber id="time" type="text" v-model="state.time" :min="0" fluid />
        <label for="time">Время приготовления, минут</label>
      </IftaLabel>

      <div class="form-item">
        <SelectButton
          class="difficulty-btns"
          id="type"
          v-model="state.difficulty"
          :options="['Легко', 'Средне', 'Сложно']"
          fluid
        />
      </div>
    </div>

    <div class="form-item">
      <h5 class="b-heading">Метки</h5>
      <TagList></TagList>
    </div>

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
      />
      <Button label="Сохранить" class="p-button-success" severity="success" @click="applyHandler" />
    </section>
  </section>
</template>

<style lang="scss">
.difficulty-btns {
  height: 100%;
}
</style>
