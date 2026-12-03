<script setup lang="ts">
import type { MealTime, User } from '@/types/User';
import { ref, computed } from 'vue';
import {
  Button,
  Input,
  Separator,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow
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

const sumCaloriePercent = computed(() => {
  return mealtimesList.value.reduce((acc, curr) => (acc += curr.caloriePercent), 0);
});

const removeMeal = (delete_meal: MealTime) => {
  mealtimesList.value = mealtimesList.value.filter(
    (m) =>
      m.name !== delete_meal.name &&
      m.group !== delete_meal.group &&
      m.caloriePercent !== delete_meal.caloriePercent
  );
};

defineExpose({ mealtimesList, sumCaloriePercent });
</script>

<template>
  <section class="MealTimes">
    <div class="flex items-center gap-4 mb-4 pl-2">
      <h4 class="b-heading">Приёмы пищи</h4>
      <Button
        class="rounded-full"
        size="sm"
        variant="secondary"
        @click="addMeal"
        :disabled="mealtimesList.length >= 10"
      >
        <i class="mdi mdi-plus-circle-outline"></i>
        <span class="text-xs">Добавить</span>
      </Button>
    </div>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead></TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Группа</TableHead>
          <TableHead>Процент калорий</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="item in mealtimesList">
          <TableCell>
            <Button size="icon" variant="secondary" class="rounded-full" @click="removeMeal(item)">
              <i class="mdi mdi-close"></i>
            </Button>
          </TableCell>
          <TableCell>
            <Input v-model="item.name" />
          </TableCell>
          <TableCell>
            <div class="flex flex-col gap-1 w-full">
              <Select v-model="item.group">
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
          </TableCell>
          <TableCell>
            <Input type="number" v-model="item.caloriePercent" class="w-full" :min="0" :max="100" />
          </TableCell>
          <TableCell>
            <div class="calorie-percent">
              <span class="b-text--secondary">
                {{ Math.floor((props.calories / 100) * item.caloriePercent) }}&nbsp;ккал.
              </span>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colspan="5" class="text-center">
            Распределено {{ sumCaloriePercent }}% калорий
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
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
