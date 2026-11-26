<script setup lang="ts">
import type { UserMacronutrients, User } from '@/types/User';
import { ref, toRaw, useTemplateRef, computed } from 'vue';
import { InputText, Select, IftaLabel, InputNumber, SelectButton } from 'primevue';
import { Separator } from '@/components/ui';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import MealTimes from '@/components/app/user/MealTimes.vue';

import type { CaloriesTargetProps } from '@/ext/macronutrientsCalc.ts';
import MacronutrientsCalc from '@/components/app/user/MacronutrientsCalc.vue';

type GenderSelect = {
  label: string;
  value: User['gender'];
};

type TargetSelect = {
  label: string;
  value: User['target'];
};

type PresetSelect = {
  label: string;
  value: User['userSettings']['preset'];
};

type ActivitySelect = {
  label: string;
  value: User['userSettings']['activityType'];
};

interface ISelectOptions {
  gender: GenderSelect[];
  target: TargetSelect[];
  preset: PresetSelect[];
  activity: ActivitySelect[];
}

const props = withDefaults(
  defineProps<{
    init?: User;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const defaultState: User = {
  _id: '',
  name: '',
  age: 18,
  weight: 0,
  height: 180,
  gender: 'male',
  target: 'maintain',
  userSettings: {
    preset: 'default',
    activityType: 0,
    calories: 0,
    proteins: 0,
    lipids: 0,
    carbs: 0
  },
  mealtimes: []
};

const state = ref<User>(structuredClone(Object.assign(defaultState, toRaw(props.init))));
const mealtimes = useTemplateRef('mealtimes');

const selectOptions: ISelectOptions = {
  gender: [
    {
      label: 'Мужской',
      value: 'male'
    },
    {
      label: 'Женский',
      value: 'female'
    }
  ],
  target: [
    {
      label: 'Снижение веса (-15%)',
      value: 'lose'
    },
    {
      label: 'Поддержание',
      value: 'maintain'
    },
    {
      label: 'Набор массы (+15%)',
      value: 'gain'
    }
  ],
  preset: [
    {
      label: 'По умолчанию',
      value: 'default'
    },
    {
      label: 'Для спорта',
      value: 'sport'
    },
    {
      label: 'При беременности',
      value: 'pregnancy'
    },
    {
      label: 'При грудном вскармливании',
      value: 'breastfeeding'
    }
  ],
  activity: [
    {
      label: 'Сидячий образ жизни, отсутствие тренировок',
      value: 0
    },
    {
      label: 'Легкая активность (небольшие упражнения или прогулки 1–3 раза в неделю)',
      value: 1
    },
    {
      label: 'Умеренная активность (тренировки 3–4 раза в неделю)',
      value: 2
    },
    {
      label:
        'Высокая активность (интенсивные тренировки 5–7 раз в неделю или тяжелая физическая работа)',
      value: 3
    },
    {
      label: 'Экстремальная нагрузка (очень тяжелый труд или тренировки по несколько раз в день)',
      value: 4
    }
  ]
};

const targetsUserProps = computed((): CaloriesTargetProps & UserMacronutrients => {
  return {
    gender: state.value.gender,
    age: state.value.age,
    weight: state.value.weight,
    height: state.value.height,
    activityType: state.value.userSettings.activityType,
    target: state.value.target,
    calories: state.value.userSettings.calories,
    proteins: state.value.userSettings.proteins,
    lipids: state.value.userSettings.lipids,
    carbs: state.value.userSettings.carbs
  };
});

const restoreState = () => {
  state.value = structuredClone(Object.assign(defaultState, toRaw(props.init)));
};

const applyHandler = () => {
  state.value.mealtimes = mealtimes.value?.mealtimesList || [];
  emit('apply', state.value);
};

const macronutrientsHandler = (m: UserMacronutrients) => {
  state.value.userSettings = { ...state.value.userSettings, ...m };
};
</script>

<template>
  <div class="UserDialog">
    <div class="form-row">
      <IftaLabel>
        <InputText id="name" type="text" v-model="state.name" fluid />
        <label for="name">Имя</label>
      </IftaLabel>
      <IftaLabel>
        <InputNumber
          id="weight"
          v-model="state.age"
          :min="0"
          :max="1000"
          :maxFractionDigits="1"
          fluid
        />
        <label for="weight">Возраст</label>
      </IftaLabel>
      <IftaLabel>
        <InputNumber
          id="weight"
          v-model="state.weight"
          :min="0"
          :max="1000"
          :maxFractionDigits="1"
          fluid
        />
        <label for="weight">Вес, кг</label>
      </IftaLabel>
      <IftaLabel>
        <InputNumber id="weight" v-model="state.height" :min="40" :max="500" fluid />
        <label for="weight">Рост, см.</label>
      </IftaLabel>
    </div>
    <SelectButton
      id="gender"
      v-model="state.gender"
      :options="selectOptions.gender"
      optionValue="value"
      optionLabel="label"
      size="large"
      fluid
    ></SelectButton>
    <div class="form-row">
      <IftaLabel style="max-width: 33%">
        <Select
          id="activity"
          v-model="state.userSettings.activityType"
          :options="selectOptions.activity"
          fluid
          optionValue="value"
          optionLabel="label"
        ></Select>
        <label for="activity">Активность</label>
      </IftaLabel>
      <IftaLabel>
        <Select
          id="target"
          v-model="state.target"
          :options="selectOptions.target"
          fluid
          optionValue="value"
          optionLabel="label"
        ></Select>
        <label for="target">Цель</label>
      </IftaLabel>
      <IftaLabel>
        <Select
          id="preset"
          v-model="state.userSettings.preset"
          :options="selectOptions.preset"
          fluid
          optionValue="value"
          optionLabel="label"
        ></Select>
        <label for="preset">Пресет</label>
      </IftaLabel>
    </div>
    <Separator class="my-2" />
    <MacronutrientsCalc v-bind="targetsUserProps" @change="macronutrientsHandler" />
    <Separator class="my-2" />
    <MealTimes
      ref="mealtimes"
      :calories="state.userSettings.calories"
      :mealtimes="state.mealtimes"
    />

    <DialogFooter @apply="applyHandler" @cancel="emit('cancel')" @restore="restoreState" />
  </div>
</template>

<style lang="scss">
.UserDialog {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .form-row {
    display: flex;
    gap: 0.5rem;
    width: 100%;

    & > * {
      flex-basis: 50%;
    }
  }

  .predicted-calories {
    @extend .b-text--secondary !optional;
    display: inline-block;
    border-bottom: 1px dashed;
    cursor: pointer;
    font-size: 0.875rem;
  }
}
</style>
