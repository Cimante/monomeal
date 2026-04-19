<script setup lang="ts">
import { shallowRef, onMounted } from 'vue';
import { Divider } from 'primevue';

import { useStore } from '@/store/index';
import DataTable from '@/components/DataTable.vue';

const store = useStore();
const dataColumns = [
  {
    field: 'name',
    header: 'Название'
  },
  {
    field: 'labels',
    header: 'Метки'
  },
  {
    field: 'isNew',
    header: 'Новый'
  }
];

onMounted(() => {
  store.loadIngredients();
});
</script>

<template>
  <section>
    <h1 class="b-heading">Ингредиенты</h1>
    <Divider />

    <DataTable :data="store.ingredients" :columns="dataColumns" />
  </section>
</template>
