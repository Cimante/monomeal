<script setup lang="ts">
import { onMounted } from 'vue';
import { Divider } from 'primevue';

import { useStore } from '@/store/ingredientStore';
import DataTable from '@/components/DataTable.vue';
import Search from '@/components/Search.vue';

import IngredientsService from '@/services/Ingredients';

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

const searchHandler = (query: string) => {
  IngredientsService.getIngredientsByName(query).then((res) => (store.ingredients = res.data));
};
</script>

<template>
  <section>
    <h1 class="b-heading">Ингредиенты</h1>
    <Divider />

    <Search @request="searchHandler" />

    <DataTable :data="store.ingredients" :columns="dataColumns" />
  </section>
</template>
