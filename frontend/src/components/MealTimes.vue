<script setup lang="ts">
import type { IUser, TMealTime } from '@/types/User';
import { ref } from 'vue';
import { DataTable, Column, Button, InputText, Select, InputNumber } from 'primevue';

const props = defineProps<{
  mealtimes: IUser['mealtimes'];
  calories: IUser['userSettings']['calories'];
}>();

const mealtimesList = ref<TMealTime[]>([...props.mealtimes]);

const initialMeal: TMealTime = {
  name: '',
  group: null,
  caloriePercent: 0
};

const groupSelectOptions = [
  {
    label: 'Завтрак',
    value: 'Завтрак'
  },
  {
    label: 'Обед',
    value: 'Обед'
  },
  {
    label: 'Ужин',
    value: 'Ужин'
  },
  {
    label: 'Перекус',
    value: 'Перекус'
  }
];

const addMeal = () => mealtimesList.value.push({ ...initialMeal });

const removeMeal = (delete_meal: TMealTime) => {
  mealtimesList.value = mealtimesList.value.filter(
    (m) =>
      m.name !== delete_meal.name &&
      m.group !== delete_meal.group &&
      m.caloriePercent !== delete_meal.caloriePercent
  );
};

defineExpose({ mealtimesList });
</script>

<template>
  <section class="MealTimes">
    <DataTable :value="mealtimesList" tableClass="mealtimesTable">
      <template #header>
        <div class="mealtimesTable__header">
          <h4 class="b-heading">Приёмы пищи</h4>
          <Button
            rounded
            size="small"
            label="Добавить"
            @click="addMeal"
            :disabled="mealtimesList.length >= 10"
          ></Button>
        </div>
      </template>
      <template #empty>
        <p class="b-text--nullish">Нет данных</p>
      </template>
      <Column style="padding: 0">
        <template #body="slotProps">
          <Button
            size="small"
            text
            rounded
            icon="mdi mdi-close"
            severity="danger"
            @click="removeMeal(slotProps.data)"
          ></Button>
        </template>
      </Column>
      <Column field="name" header="Название">
        <template #body="slotProps">
          <InputText v-model="slotProps.data.name" style="width: 100%"></InputText>
        </template>
      </Column>
      <Column field="group" header="Группа">
        <template #body="slotProps">
          <Select
            v-model="slotProps.data.group"
            :options="groupSelectOptions"
            optionLabel="label"
            optionValue="value"
            style="width: 100%"
          ></Select>
        </template>
      </Column>
      <Column field="caloriePercent" header="Процент калорий">
        <template #body="slotProps">
          <InputNumber
            v-model="slotProps.data.caloriePercent"
            :min="0"
            :max="100"
            suffix="&nbsp;%"
            style="width: 100%"
          ></InputNumber>
        </template>
      </Column>
      <Column style="min-width: 4rem">
        <template #body="slotProps">
          <div class="calorie-percent">
            <Divider layout="vertical" />
            <span class="b-text--secondary">
              {{ Math.floor((props.calories / 100) * slotProps.data.caloriePercent) }}&nbsp;ккал.
            </span>
          </div>
        </template>
      </Column>
    </DataTable>
  </section>
</template>

<style lang="scss">
.MealTimes {
  .mealtimesTable__header {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .mealtimesTable {
    .calorie-percent {
      display: flex;
      align-items: center;

      .p-divider {
        margin-left: 0;
      }
    }
  }
}
</style>
