<script setup lang="ts">
import type { MealTime, User } from '@/types/User';
import { ref } from 'vue';
import { DataTable, Column } from 'primevue';
import {
  Button,
  Input,
  Label,
  Separator,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from '@/components/ui';

const props = defineProps<{
  mealtimes: User['mealtimes'];
  calories: User['userSettings']['calories'];
}>();

const mealtimesList = ref<MealTime[]>([...props.mealtimes]);

const initialMeal: MealTime = {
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

const removeMeal = (delete_meal: MealTime) => {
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
            class="rounded-full"
            size="sm"
            @click="addMeal"
            :disabled="mealtimesList.length >= 10"
          >
            <span>Добавить</span>
          </Button>
        </div>
      </template>
      <template #empty>
        <p class="b-text--nullish">Нет данных</p>
      </template>
      <Column style="padding: 0">
        <template #body="slotProps">
          <Button
            class="rounded-full"
            size="sm"
            variant="ghost"
            @click="removeMeal(slotProps.data)"
          >
            <i class="mdi mdi-close"></i>
          </Button>
        </template>
      </Column>
      <Column field="name" header="Название">
        <template #body="slotProps">
          <Input v-model="slotProps.data.name" class="w-full" />
        </template>
      </Column>
      <Column field="group" header="Группа">
        <template #body="slotProps">
          <div class="flex flex-col gap-1 w-full">
            <Select v-model="slotProps.data.group">
              <SelectTrigger class="w-full overflow-hidden">
                <SelectValue class="truncate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="type in groupSelectOptions"
                  :key="type.label"
                  :value="type.value"
                >
                  {{ type.label }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </template>
      </Column>
      <Column field="caloriePercent" header="Процент калорий">
        <template #body="slotProps">
          <Input
            type="number"
            v-model="slotProps.data.caloriePercent"
            class="w-full"
            :min="0"
            :max="100"
          />
        </template>
      </Column>
      <Column style="min-width: 4rem">
        <template #body="slotProps">
          <div class="calorie-percent">
            <Separator orientation="vertical" />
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
