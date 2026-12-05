<script setup lang="ts">
import type { UserMacronutrients, User } from '@/types/User';
import { ref, toRaw, useTemplateRef, computed } from 'vue';
import {
  Separator,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  ToggleGroup,
  ToggleGroupItem
} from '@/components/ui';
import DialogFooter from '@/components/dialogs/_DialogFooter.vue';
import MealTimes from '@/components/app/MealTimes.vue';

import type { CaloriesTargetProps } from '@/ext/macronutrientsCalc.ts';
import MacronutrientsCalc from '@/components/app/MacronutrientsCalc.vue';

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
const mealtimesRef = useTemplateRef<InstanceType<typeof MealTimes>>('mealtimes');

const selectOptions: ISelectOptions = {
  gender: [
    {
      label: 'М',
      value: 'male'
    },
    {
      label: 'Ж',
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
  state.value.mealtimes = mealtimesRef.value?.mealtimesList || [];
  emit('apply', state.value);
};

const disabledApply = computed(() => {
  if (!mealtimesRef.value) return true;
  return Boolean(
    !mealtimesRef.value?.sumCaloriePercent || mealtimesRef.value?.sumCaloriePercent !== 100
  );
});

const macronutrientsHandler = (m: UserMacronutrients) => {
  state.value.userSettings = { ...state.value.userSettings, ...m };
};
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex gap-1 items-end">
      <div class="flex flex-col gap-1">
        <Label for="name" class="pl-1">Имя</Label>
        <Input id="name" v-model="state.name" />
      </div>
      <div class="flex flex-col gap-1">
        <Label for="age" class="pl-1">Возраст</Label>
        <Input id="age" :min="0" :max="150" v-model.number="state.age" />
      </div>
      <div class="flex flex-col gap-1">
        <Label for="weight" class="pl-1">Вес, кг</Label>
        <Input id="weight" v-model.number="state.weight" :min="0" :max="1000" />
      </div>
      <div class="flex flex-col gap-1">
        <Label for="height" class="pl-1">Рост, см.</Label>
        <Input id="height" v-model.number="state.height" :min="40" :max="300" />
      </div>
      <div class="flex flex-col gap-1">
        <Label class="pl-1">Пол</Label>
        <ToggleGroup variant="outline" v-model="state.gender">
          <ToggleGroupItem
            v-for="gender in selectOptions.gender"
            :value="gender.value"
            :key="gender.value"
          >
            {{ gender.label }}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>

    <div class="flex gap-1">
      <div class="flex flex-col gap-1 size-[33%]">
        <Label class="pl-1">Активность</Label>
        <Select v-model="state.userSettings.activityType">
          <SelectTrigger class="w-full overflow-hidden">
            <SelectValue class="truncate" placeholder="Выбрать активность" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="activity in selectOptions.activity"
              :key="activity.label"
              :value="activity.value"
            >
              {{ activity.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div class="flex flex-col gap-1 size-[33%]">
        <Label class="pl-1">Цель</Label>
        <Select v-model="state.target">
          <SelectTrigger class="w-full overflow-hidden">
            <SelectValue placeholder="Выбрать цель" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="target in selectOptions.target"
              :key="target.label"
              :value="target.value"
            >
              {{ target.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div class="flex flex-col gap-1 size-[33%]">
        <Label class="pl-1">Пресет</Label>
        <Select v-model="state.userSettings.preset">
          <SelectTrigger class="w-full overflow-hidden">
            <SelectValue placeholder="Выбрать активность" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="preset in selectOptions.preset"
              :key="preset.label"
              :value="preset.value"
            >
              {{ preset.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <Separator class="my-2" />
    <MacronutrientsCalc v-bind="targetsUserProps" @change="macronutrientsHandler" />
    <Separator class="my-2" />
    <MealTimes
      ref="mealtimes"
      :calories="state.userSettings.calories"
      :mealtimes="state.mealtimes"
    />

    <DialogFooter
      :disabled-apply="disabledApply"
      @apply="applyHandler"
      @cancel="emit('cancel')"
      @restore="restoreState"
    />
  </div>
</template>

<style lang="scss">
.predicted-calories {
  @extend .b-text--secondary !optional;
  display: inline-block;
  border-bottom: 1px dashed;
  cursor: pointer;
  font-size: 0.875rem;
}
</style>
