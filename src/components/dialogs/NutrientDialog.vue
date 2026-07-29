<script setup lang="ts">
import type { INutrient } from '@/types/Nutrient';
import { reactive } from 'vue';
import { InputText, IftaLabel, Select, InputNumber, Button, Divider } from 'primevue';
import Editor from '@/components/Editor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import { nutrientTypeDict } from '@/ext/dicts';

const props = withDefaults(
  defineProps<{
    init?: INutrient;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const state = reactive(Object.assign({}, props.init));
const typeOptions = Object.entries(nutrientTypeDict).map(([key, value]) => ({
  name: value,
  type: key
}));

const restoreHandler = () => {
  Object.assign(state, props.init);
};
</script>

<template>
  <section class="NutrientDialog form-modal">
    <div class="form-col">
      <IftaLabel class="form-item">
        <label for="name">Название</label>
        <InputText id="name" type="text" v-model="state.name" fluid />
      </IftaLabel>
      <section class="form-item">
        <Editor v-model="state.description" />
      </section>
      <IftaLabel class="form-item">
        <Select
          id="type"
          v-model="state.type"
          :options="typeOptions"
          optionLabel="name"
          optionValue="type"
          fluid
        ></Select>
        <label for="type">Тип</label>
      </IftaLabel>

      <div class="form-row">
        <IftaLabel class="form-item">
          <InputNumber
            id="daily_rate"
            v-model="state.daily_rate.fixed"
            :min="0"
            :maxFractionDigits="2"
            fluid
            :suffix="` ${state.units}`"
          />
          <label for="daily_rate">Дневная норма</label>
        </IftaLabel>
        <IftaLabel class="form-item">
          <label for="units">Единицы измерения</label>
          <InputText id="units" type="text" v-model="state.units" fluid />
        </IftaLabel>
      </div>

      <IftaLabel class="form-item">
        <label for="alias">Прочие названия</label>
        <InputText id="alias" type="text" v-model="state.alias" fluid />
      </IftaLabel>
    </div>

    <Divider />
    <DialogFooter
      @apply="emit('apply', state)"
      @cancel="emit('cancel')"
      @restore="restoreHandler"
    />
  </section>
</template>

<style lang="scss">
.form-item {
  input {
    font-variant-numeric: tabular-nums;
  }
}
</style>
