<script setup lang="ts">
import { shallowRef, onMounted, computed } from 'vue';
import { Divider, Select } from 'primevue';

import { useStore } from '@/store/index';
import DataTable from '@/components/DataTable.vue';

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

const dataColumns = [
  {
    field: 'name',
    header: 'Название'
  },
  {
    field: 'description',
    header: 'Описание'
  },
  {
    field: 'units',
    header: 'Единицы измерения'
  },
  {
    field: 'daily_rate',
    header: 'Дневная норма'
  },
  {
    field: 'alias',
    header: 'Прочие названия'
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
  <section>
    <h1 class="b-heading">Нутриенты</h1>
    <Divider />

    <DataTable :data="nutrientsFiltered" :columns="dataColumns">
      <template #header-left>
        <Select
          v-model="typeFilter"
          :options="options"
          optionLabel="label"
          optionValue="value"
          placeholder="Выбрать раздел"
          size="small"
        ></Select>
      </template>
    </DataTable>
  </section>
</template>
