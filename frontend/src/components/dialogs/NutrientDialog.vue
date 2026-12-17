<script setup lang="ts">
import type { CreateNutrient, Nutrient } from '@/types/Nutrient';
import { reactive, toRaw } from 'vue';
import { Label, Input } from '@/components/ui';
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Field,
  FieldGroup,
  FieldLegend,
  FieldSet
} from '@/components/ui';
import Editor from '@/components/app/QuillEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';
import { nutrientTypeDict } from '@/ext/dicts';

const props = withDefaults(
  defineProps<{
    init?: Nutrient;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const defaultState: CreateNutrient = {
  name: '',
  description: '',
  type: 'other',
  units: '',
  alias: '',
  order: 0,
  weight: 1,
  daily_rate: {
    fixed: 0,
    common: {
      min: 0,
      max: 0
    },
    sport: {
      min: 0,
      max: 0
    },
    pregnancy: {
      min: 0,
      max: 0
    },
    breastfeeding: {
      min: 0,
      max: 0
    },
    male: {
      min: 0,
      max: 0
    },
    female: {
      min: 0,
      max: 0
    },
    weightFactor: {
      min: 0,
      max: 0
    },
    weightFactorSport: {
      min: 0,
      max: 0
    }
  }
};

const state = reactive(Object.assign(defaultState, toRaw(props.init)));
const typeOptions = Object.entries(nutrientTypeDict);

const restoreHandler = () => {
  Object.assign(state, defaultState, toRaw(props.init));
};
</script>

<template>
  <section class="NutrientDialog flex flex-col gap-2 h-160">
    <div class="grid grid-cols-2 gap-2 h-full w-full min-w-0 min-h-0">
      <div class="flex flex-col gap-4 h-full min-h-0">
        <div class="flex gap-1">
          <div class="flex flex-col gap-1 grow">
            <Label for="name" class="mb-1">Название</Label>
            <Input id="name" v-model="state.name" />
          </div>
          <div class="flex flex-col gap-1">
            <Label for="order" class="mb-1">Подярок</Label>
            <NumberField
              id="order"
              class="w-full tabular-nums"
              :default-value="0"
              :min="0"
              :max="99"
              :format-options="{ maximumFractionDigits: 1 }"
              :step="1"
              v-model="state.order"
            >
              <NumberFieldContent>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldContent>
            </NumberField>
          </div>
        </div>

        <div class="flex flex-row gap-2 w-full">
          <div class="flex gap-0.5 flex-col w-full">
            <Label for="type" class="mb-1">Тип</Label>
            <Select id="type" v-model="state.type">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="Выбрать тип" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="option in typeOptions" :key="option[0]" :value="option[0]">
                  {{ option[1] }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="flex flex-col gap-0.5 w-full">
            <Label for="units" class="mb-1">Единицы измерения</Label>
            <Input id="units" v-model="state.units" />
          </div>
        </div>

        <div class="flex gap-2">
          <div class="flex flex-col gap-1 grow">
            <Label for="alias" class="mb-1">Прочие названия</Label>
            <Input id="alias" class="w-full" v-model="state.alias" />
          </div>
          <div class="flex flex-col gap-1">
            <Label for="order" class="mb-1">Вес в подборе</Label>
            <NumberField
              id="order"
              class="w-full tabular-nums"
              :min="0.1"
              :max="10"
              :format-options="{ maximumFractionDigits: 1 }"
              :step="0.1"
              v-model="state.weight"
            >
              <NumberFieldContent>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldContent>
            </NumberField>
          </div>
        </div>

        <FieldSet class="customFieldSet rounded-md grow">
          <FieldLegend>Дневные нормы</FieldLegend>
          <FieldGroup class="grid gap-3 w-full grid-cols-2">
            <Field class="flex flex-column gap-1 col-span-2">
              <Label for="fixed">Фиксированная, {{ state.units }}</Label>
              <NumberField
                id="fixed"
                class="w-full"
                :default-value="0"
                :min="0"
                :format-options="{ maximumFractionDigits: 2 }"
                :step="0.1"
                v-model="state.daily_rate.fixed"
              >
                <NumberFieldContent>
                  <NumberFieldDecrement />
                  <NumberFieldInput />
                  <NumberFieldIncrement />
                </NumberFieldContent>
              </NumberField>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.common">
                <template #label>Стандартная, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.weightFactor">
                <template #label>Стандартная на 1 кг веса, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.sport">
                <template #label>Для спортсменов, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.weightFactorSport">
                <template #label>Для спортсменов на 1 кг веса, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.male">
                <template #label>Для мужчин, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.female">
                <template #label>Для женщин, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.pregnancy">
                <template #label>При беременности, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers v-model="state.daily_rate.breastfeeding">
                <template #label>При кормлении грудью, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
          </FieldGroup>
        </FieldSet>
      </div>
      <div class="flex flex-col h-full min-h-0 w-full min-w-0">
        <Label for="editor" class="mb-2">Описание</Label>
        <Editor id="editor" class="h-full min-h-0" v-model="state.description" />
      </div>
    </div>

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

.form-row > .form-item input {
  height: 100%;
}

.customFieldSet {
  border: 1px solid var(--input);
  padding: 0 calc(var(--spacing) * 4) calc(var(--spacing) * 2);
}
</style>
