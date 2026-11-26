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

onMounted(() => {
  if (checkProps(props)) state.value = calc(props);
  else {
    const temp = Object.entries(props).filter(([k, _]) => k in state.value);
    Object.assign(state.value, Object.fromEntries(temp));
  }
});

watch(props, (p) => (state.value = calc(p)), {
  deep: true
});

watch(state, (s) => emit('change', s));
</script>

<template>
  <div class="MarconutrientsCalc">
    <div class="form-row">
      <div class="form-col">
        <Label for="calories" class="mb-1 pl-1">Калории</Label>
        <Input
          id="calories"
          type="number"
          v-model="state.calories"
          :min="1000"
          :max="10000"
          :maxFractionDigits="1"
          fluid
        />
      </div>
      <div class="form-col">
        <Label for="proteins" class="mb-1 pl-1">Белки</Label>
        <Input type="number" id="proteins" v-model="state.proteins" :min="0" :max="1000" fluid />
      </div>
      <div class="form-col">
        <Label for="lipids" class="mb-1 pl-1">Жиры</Label>
        <Input id="lipids" type="number" v-model="state.lipids" :min="0" :max="1000" fluid />
      </div>
      <div class="form-col">
        <Label for="lipids" class="mb-1 pl-1">Углеводы</Label>
        <Input id="carbs" type="number" v-model="state.carbs" :min="0" :max="1000" fluid />
      </div>
    </div>
    <div class="form-row">
      <Button class="mx-auto mt-3 text-md" @click="state = calc(props)">
        <span>Рассчитать</span>
      </Button>
    </div>
  </div>
</template>
