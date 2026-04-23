<script setup lang="ts">
import { onMounted } from 'vue';
import { Divider } from 'primevue';

import useModalStore from '@/composables/useModalStore';
import { useStore } from '@/store/recipeStore';
import DataTable from '@/components/DataTable.vue';
import CreateRecipe from '@/components/dialogs/CreateRecipe.vue';

const store = useStore();
const modalStore = useModalStore();
const dataColumns = [
  {
    field: 'name',
    header: 'Имя'
  },
  {
    field: 'type',
    header: 'Тип'
  },
  {
    field: 'time',
    header: 'Время, мин.'
  },
  {
    field: 'difficulty',
    header: 'Сложность'
  },
  {
    field: 'labels',
    header: 'Метки'
  }
];

onMounted(() => {
  store.loadRecipes();
});

const handleAdd = () => {
  modalStore.openModal({
    component: CreateRecipe,
    title: 'Создание рецепта'
  });
};
</script>

<template>
  <div>
    <h1 class="b-heading">Рецепты</h1>
    <Divider />

    <DataTable :data="store.recipes" :columns="dataColumns" @add="handleAdd" />
  </div>
</template>
