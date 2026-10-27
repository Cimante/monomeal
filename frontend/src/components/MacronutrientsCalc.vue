<script setup lang="ts">
import type { UserState } from '@/types/User';
import { ref, watch, onMounted } from 'vue';
import { Button } from 'primevue';
import { calc } from '@/ext/macronutrientsCalc';
import type { ICaloriesTargetProps } from '@/ext/macronutrientsCalc';
import typedKeys from '@/ext/typedKeys';

type Props = ICaloriesTargetProps & UserState;

const props = defineProps<Props>();
const emit = defineEmits(['change']);

const state = ref<UserState>({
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
        <IftaLabel>
          <InputNumber
            id="calories"
            v-model="state.calories"
            :min="1000"
            :max="10000"
            :maxFractionDigits="1"
            fluid
          />
          <label for="calories">Калории</label>
        </IftaLabel>
      </div>
      <div class="form-col">
        <IftaLabel>
          <InputNumber id="proteins" v-model="state.proteins" :min="0" :max="1000" fluid />
          <label for="proteins">Белки</label>
        </IftaLabel>
      </div>
      <div class="form-col">
        <IftaLabel>
          <InputNumber id="lipids" v-model="state.lipids" :min="0" :max="1000" fluid />
          <label for="lipids">Жиры</label>
        </IftaLabel>
      </div>
      <div class="form-col">
        <IftaLabel>
          <InputNumber id="carbs" v-model="state.carbs" :min="0" :max="1000" fluid />
          <label for="carbs">Углеводы</label>
        </IftaLabel>
      </div>
    </div>
    <div class="form-row">
      <Button
        style="margin-inline: auto; margin-top: 1rem"
        label="Рассчитать"
        severity="info"
        size="small"
        @click="state = calc(props)"
      ></Button>
    </div>
  </div>
</template>
