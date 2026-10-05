<script setup lang="ts">
import type { INutrient } from '@/types/Nutrient';
import { reactive, toRaw } from 'vue';
import { InputText, IftaLabel, Select, InputNumber, Divider, Fieldset } from 'primevue';
import Editor from '@/components/TextEditor.vue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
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
const typeOptions = Object.entries(nutrientTypeDict).map(([key, value]) => ({
  name: value,
  type: key
}));

const restoreHandler = () => {
  Object.assign(state, defaultState, toRaw(props.init));
};
</script>

<template>
  <section class="NutrientDialog">
    <div class="form-modal">
      <div class="form-col">
        <IftaLabel class="form-item">
          <label for="name">Название</label>
          <InputText id="name" type="text" v-model="state.name" fluid />
        </IftaLabel>
        <div class="form-row">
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

          <IftaLabel class="form-item">
            <label for="units">Единицы измерения</label>
            <InputText id="units" type="text" v-model="state.units" fluid />
          </IftaLabel>
        </div>

        <IftaLabel class="form-item">
          <label for="alias">Прочие названия</label>
          <InputText id="alias" type="text" v-model="state.alias" fluid />
        </IftaLabel>

        <Fieldset legend="Дневные нормы" class="form-set">
          <div class="form-item grid-item">
            <label for="">Фиксированная</label>
            <InputNumber
              v-model="state.daily_rate.fixed"
              :min="0"
              :maxFractionDigits="2"
              fluid
              :suffix="` ${state.units}`"
            ></InputNumber>
          </div>
          <div class="form-item grid-item">
            <label for="">Стандартная</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.common.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.common.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">Стандартная на 1 кг веса</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.weightFactor.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.weightFactor.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>

          <div class="form-item grid-item">
            <label for="">Для спортсменов</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.sport.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.sport.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">Для спортсменов на 1 кг веса</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.weightFactorSport.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.weightFactorSport.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">Для мужчин</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.male.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.male.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">Для женщин</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.female.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.female.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">При беременности</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.pregnancy.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.pregnancy.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
          <div class="form-item grid-item">
            <label for="">При кормлении грудью</label>
            <div class="form-row">
              <InputNumber
                v-model="state.daily_rate.breastfeeding.min"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
              <span>&nbsp;—&nbsp;</span>
              <InputNumber
                v-model="state.daily_rate.breastfeeding.max"
                :min="0"
                :maxFractionDigits="2"
                fluid
                :suffix="` ${state.units}`"
              ></InputNumber>
            </div>
          </div>
        </Fieldset>
      </div>
      <div class="form-col">
        <section class="form-item">
          <Editor v-model="state.description" height="34.6rem" />
        </section>
      </div>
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

.form-row > .form-item input {
  height: 100%;
}

.form-set {
  .p-fieldset-content-container .p-fieldset-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    width: 100%;

    .grid-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;

      &:first-child {
        grid-column: 1 / 3;
      }

      .form-row {
        align-items: center;
      }

      label {
        padding-left: 3px;
      }
    }
  }
}
</style>
