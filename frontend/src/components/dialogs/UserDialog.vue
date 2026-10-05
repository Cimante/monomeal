<script setup lang="ts">
import type IUser from '@/types/User';
import { ref, toRaw } from 'vue';
import { InputText, Select, IftaLabel, InputNumber, SelectButton } from 'primevue';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';

type GenderSelect = {
  label: string;
  value: IUser['gender'];
};

type TargetSelect = {
  label: string;
  value: IUser['target'];
};

type PresetSelect = {
  label: string;
  value: IUser['userSettings']['preset'];
};

interface ISelectOptions {
  gender: GenderSelect[];
  target: TargetSelect[];
  preset: PresetSelect[];
}

const props = withDefaults(
  defineProps<{
    init?: IUser;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const defaultState: IUser = {
  _id: '',
  name: '',
  weight: 0,
  gender: 'male',
  target: 'maintain',
  userSettings: {
    preset: 'default'
  }
};

const state = ref<IUser>(structuredClone(Object.assign(defaultState, toRaw(props.init))));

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
      label: 'Снижение веса',
      value: 'lose'
    },
    {
      label: 'Поддержание',
      value: 'maintain'
    },
    {
      label: 'Набор массы',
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
  ]
};

const restoreState = () => {
  state.value = structuredClone(Object.assign(defaultState, toRaw(props.init)));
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
          v-model="state.weight"
          :min="0"
          :max="1000"
          :maxFractionDigits="1"
          fluid
        />
        <label for="weight">Вес, кг</label>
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

    <DialogFooter @apply="emit('apply', state)" @cancel="emit('cancel')" @restore="restoreState" />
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
}
</style>
