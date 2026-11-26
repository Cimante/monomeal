<script setup lang="ts">
import type { INutrient } from '@/types/Nutrient';
import { reactive, toRaw } from 'vue';
import { Separator, Label, Input } from '@/components/ui';
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput
} from '@/components/ui/number-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Field, FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import Editor from '@/components/app/TextEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';
import { nutrientTypeDict } from '@/ext/dicts';

const props = withDefaults(
  defineProps<{
    init?: INutrient;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const defaultState = {
  name: '',
  description: '',
  type: '',
  units: '',
  alias: '',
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
  <section class="NutrientDialog">
    <div class="form-modal">
      <div class="form-col">
        <div class="form-item">
          <Label for="name" class="mb-1 pl-1">Название</Label>
          <Input id="name" v-model="state.name" />
        </div>
        <div class="flex flex-row gap-2 w-full">
          <div class="flex gap-0.5 flex-col w-full">
            <Label for="type" class="mb-1 pl-1">Тип</Label>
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
            <Label for="units" class="mb-1 pl-1">Единицы измерения</Label>
            <Input id="units" v-model="state.units" />
          </div>
        </div>

        <div class="form-item">
          <Label for="alias" class="mb-1 pl-1">Прочие названия</Label>
          <Input id="alias" class="w-full" v-model="state.alias" />
        </div>

        <FieldSet class="customFieldSet">
          <FieldLegend>Дневные нормы</FieldLegend>
          <FieldGroup class="grid gap-3 w-full grid-cols-2">
            <Field class="flex flex-column gap-1 col-span-2">
              <Label for="fixed" class="pl-1">Фиксированная, {{ state.units }}</Label>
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
              <RangeNumbers
                :default-values="state.daily_rate.common"
                @change="state.daily_rate.common = $event"
              >
                <template #label>Стандартная, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.weightFactor"
                @change="state.daily_rate.weightFactor = $event"
              >
                <template #label>Стандартная на 1 кг веса, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.sport"
                @change="state.daily_rate.sport = $event"
              >
                <template #label>Для спортсменов, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.weightFactorSport"
                @change="($event) => (state.daily_rate.weightFactorSport = $event)"
              >
                <template #label>Для спортсменов на 1 кг веса, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.male"
                @change="($event) => (state.daily_rate.male = $event)"
              >
                <template #label>Для мужчин, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.female"
                @change="($event) => (state.daily_rate.female = $event)"
              >
                <template #label>Для женщин, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.pregnancy"
                @change="($event) => (state.daily_rate.pregnancy = $event)"
              >
                <template #label>При беременности, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
            <Field>
              <RangeNumbers
                :default-values="state.daily_rate.breastfeeding"
                @change="($event) => (state.daily_rate.breastfeeding = $event)"
              >
                <template #label>При кормлении грудью, {{ state.units }}</template>
              </RangeNumbers>
            </Field>
          </FieldGroup>
        </FieldSet>
      </div>
      <div class="form-col">
        <section class="form-item">
          <Editor v-model="state.description" height="34.6rem" />
        </section>
      </div>
    </div>

    <Separator class="my-2" />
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
  border-radius: var(--spacing);
  padding: 0 calc(var(--spacing) * 4) calc(var(--spacing) * 2);
}
</style>
