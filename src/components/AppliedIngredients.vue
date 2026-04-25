<script setup lang="ts">
import type { IIngredient } from '@/types/Ingredient';
import { ref, useTemplateRef } from 'vue';
import { Listbox } from 'primevue';
import IngredientsService from '@/services/Ingredients';
import Search from '@/components/Search.vue';

const emit = defineEmits(['list-change']);

const list = ref<IIngredient[]>([]);
const searchResults = ref<IIngredient[]>([]);
const searchBar = useTemplateRef('searchBar');

const searchHandler = (query: string) => {
  if (query.length === 0) {
    searchResults.value = [];
    return;
  }
  IngredientsService.getIngredientsByName(query).then((res) => (searchResults.value = res.data));
};

const applyHandler = (item: IIngredient) => {
  list.value.push(item);
  if (searchBar.value) searchBar.value.clear();
  searchResults.value = [];
  emit('list-change', list.value);
};

defineExpose({ list });
</script>

<template>
  <section class="AppliedIngredients">
    <Search ref="searchBar" @request="searchHandler" />

    <Listbox
      class="searchResults"
      v-show="searchResults.length > 0"
      :options="searchResults"
      optionLabel="name"
      @change="applyHandler($event.value)"
    >
    </Listbox>
  </section>
</template>

<style lang="scss">
.AppliedIngredients {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .searchResults {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 1;
    width: 100%;
  }
}
</style>
