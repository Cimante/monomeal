<script setup lang="ts">
import type { INutrient } from '@/types/Nutrients';
import { shallowRef, onMounted, computed } from 'vue';
import { useStore } from '@/store/index';

import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Select from 'primevue/select';

const store = useStore();
const typeFilter = shallowRef('All');
const options = [
  {
    label: 'Все',
    value: 'All'
  },
  {
    label: 'Аминокислоты',
    value: 'amino'
  },
  {
    label: 'Макронутриенты',
    value: 'macro'
  },
  {
    label: 'Жирорастворимые витамины',
    value: 'lipid_vit'
  },
  {
    label: 'Водорастворимые витамины',
    value: 'aqua_vit'
  },
  {
    label: 'Минералы',
    value: 'minerals'
  }
];

onMounted(() => {
  store.loadNutrients();
});

const nutrientsFiltered = computed(() => {
  if (typeFilter.value !== 'All') {
    return store.nutrients.filter((nutrient) => nutrient.type === typeFilter.value);
  }
  return store.nutrients;
});
</script>

<template>
  <div>
    <h1 class="b-heading">Нутриенты</h1>
    <br />
    <Select
      v-model="typeFilter"
      :options="options"
      optionLabel="label"
      optionValue="value"
      placeholder="Выбрать раздел"
    ></Select>
    <br /><br />

    <DataTable :value="nutrientsFiltered" tableStyle="min-width: 50rem">
      <Column field="name" header="Имя"></Column>
      <Column field="description" header="Описание"></Column>
      <Column field="units" header="Единицы измерения"></Column>
      <Column field="daily_rate" header="Дневная норма"></Column>
      <Column field="alias" header="Прочие названия"></Column>
    </DataTable>
  </div>
</template>
