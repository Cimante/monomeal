<script setup lang="ts">
import type { INutrient } from '@/types/Nutrient';
import { reactive } from 'vue';
import { InputText, Textarea, IftaLabel, Select, InputNumber, Button } from 'primevue';

const props = withDefaults(
  defineProps<{
    init?: INutrient;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const state = reactive(Object.assign({}, props.init));

type TTypeOptions = {
  name: string;
  type: INutrient['type'];
};

const typeOptions: TTypeOptions[] = [
  {
    name: 'Макронутриент',
    type: 'macro'
  },
  {
    name: 'Аминокислота',
    type: 'amino'
  },
  {
    name: 'Водорастворимый витамин',
    type: 'aqua_vit'
  },
  {
    name: 'Жирорастворимый витамин',
    type: 'lipid_vit'
  },
  {
    name: 'Минерал',
    type: 'minerals'
  }
];

const restoreHandler = () => {
  Object.assign(state, props.init);
};
</script>

<template>
  <section class="NutrientDialog">
    <IftaLabel class="form-item">
      <label for="name">Название</label>
      <InputText id="name" type="text" v-model="state.name" fluid />
    </IftaLabel>
    <IftaLabel class="form-item">
      <label for="description">Описание</label>
      <Textarea
        id="description"
        type="text"
        v-model="state.description"
        rows="20"
        fluid
        style="resize: none"
      />
    </IftaLabel>
    <IftaLabel class="form-item">
      <Select
        id="type"
        v-model="state.type"
        :options="typeOptions"
        optionLabel="name"
        optionValue="type"
        fluid
      />
      <label for="type">Тип</label>
    </IftaLabel>
    <IftaLabel class="form-item">
      <label for="units">Единицы измерения</label>
      <InputText id="units" type="text" v-model="state.units" fluid />
    </IftaLabel>
    <IftaLabel class="form-item">
      <InputNumber id="daily_rate" v-model="state.daily_rate" :min="0" fluid />
      <label for="daily_rate">Дневная норма</label>
    </IftaLabel>
    <IftaLabel class="form-item">
      <label for="alias">Прочие названия</label>
      <InputText id="alias" type="text" v-model="state.alias" fluid />
    </IftaLabel>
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
      <Button
        label="Сохранить"
        class="p-button-success"
        severity="success"
        @click="emit('apply', state)"
      />
    </section>
  </section>
</template>

<style lang="scss">
.NutrientDialog {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .form-footer {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }

  .form-restore {
    margin-right: auto;
  }
}
</style>
