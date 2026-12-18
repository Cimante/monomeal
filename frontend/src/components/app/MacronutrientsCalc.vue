<script setup lang="ts">
import type { UserMacronutrients } from '@/types/User';
import { ref, watch, onMounted } from 'vue';
import { Button, Input, Label } from '@/components/ui';
import { calc } from '@/ext/macronutrientsCalc';
import type { CaloriesTargetProps } from '@/ext/macronutrientsCalc';
import typedKeys from '@/ext/typedKeys';

type Props = CaloriesTargetProps & UserMacronutrients;

const props = defineProps<Props>();
const emit = defineEmits(['change']);

const state = ref<UserMacronutrients>({
  calories: 0,
  proteins: 0,
  lipids: 0,
  carbs: 0
});

const checkProps = (props: Props) => {
  const k = typedKeys(state.value);
  return k.filter((key) => props[key] !== 0).length === 0;
};

const updateState = (data: Props) => {
  Object.assign(state.value, calc(data));
};

onMounted(() => {
  if (checkProps(props)) updateState(props);
  else {
    const temp = Object.entries(props).filter(([k, _]) => k in state.value);
    Object.assign(state.value, Object.fromEntries(temp));
  }
});

watch(state, (s) => emit('change', s), { deep: true });
</script>

<template>
  <div class="flex gap-1 items-end">
    <div class="flex flex-col size-[20%]">
      <Label for="calories" class="mb-1 pl-1">Калории</Label>
      <Input
        id="calories"
        type="number"
        v-model.number="state.calories"
        :min="1000"
        :max="10000"
        :maxFractionDigits="1"
        fluid
      />
    </div>
    <div class="flex flex-col size-[20%]">
      <Label for="proteins" class="mb-1 pl-1">Белки</Label>
      <Input
        type="number"
        id="proteins"
        v-model.number="state.proteins"
        :min="0"
        :max="1000"
        fluid
      />
    </div>
    <div class="flex flex-col size-[20%]">
      <Label for="lipids" class="mb-1 pl-1">Жиры</Label>
      <Input id="lipids" type="number" v-model.number="state.lipids" :min="0" :max="1000" fluid />
    </div>
    <div class="flex flex-col size-[20%]">
      <Label for="lipids" class="mb-1 pl-1">Углеводы</Label>
      <Input id="carbs" type="number" v-model.number="state.carbs" :min="0" :max="1000" fluid />
    </div>
    <Button class="text-sm size-[20%] rounded-full ml-2" @click="updateState(props)">
      <span>Рассчитать</span>
    </Button>
  </div>
</template>
