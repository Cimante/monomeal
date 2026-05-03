<script setup lang="ts">
import type { IIngredient } from '@/types/Ingredient';

import { shallowRef, reactive, useTemplateRef, watch } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import { Listbox, IftaLabel, InputNumber, Button, Divider } from 'primevue';
import IngredientsService from '@/services/Ingredients';
import Search from '@/components/Search.vue';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const searchResults = shallowRef<IIngredient[]>([]);
const isResultsVisible = shallowRef(false);
const newItem = reactive<TNewItem>({
  _id: '',
  name: '',
  amount: 0
});
const search = useTemplateRef('search');

const searchHandler = (query: string) => {
  if (query.length === 0) {
    isResultsVisible.value = false;
    return;
  }
  IngredientsService.getIngredientsByName(query).then((res) => (searchResults.value = res.data));
};

const selectHandler = (item: IIngredient) => {
  newItem._id = String(item._id);
  newItem.name = item.name;
  newItem.amount = 0;

  if (search.value) search.value.query = item.name;
  searchResults.value = [];
};

const add = () => {
  storage.value.push({ ...newItem });
  newItemReset();
  if (search.value) search.value.clear();
};

const newItemReset = () => {
  newItem._id = '';
  newItem.name = '';
  newItem.amount = 0;
};

const reset = () => {
  storage.value = [];
  resetSearch();
};

const resetSearch = () => {
  if (search.value) search.value.clear();
  searchResults.value = [];
  newItemReset();
};

watch(searchResults, (results) => {
  isResultsVisible.value = results.length > 0;
});
</script>

<template>
  <section class="Meals">
    <div class="form">
      <div class="search-container">
        <Search ref="search" @request="searchHandler" style="width: 320px">
          <template #title>Поиск по названию</template>
        </Search>

        <Transition name="fade" @onAfterLeave="resetSearch">
          <div v-show="isResultsVisible">
            <Listbox
              class="searchResults"
              :options="searchResults"
              optionLabel="name"
              :highlightOnSelect="false"
              @change="selectHandler($event.value)"
            />
          </div>
        </Transition>
      </div>
      <IftaLabel class="form-item">
        <InputNumber id="amount" v-model="newItem.amount" :min="0" :maxFractionDigits="0" fluid />
        <label for="amount">Количество, гр.</label>
      </IftaLabel>
      <Button
        label="Добавить"
        icon="mdi mdi-plus-circle-outline"
        severity="success"
        raised
        @click="add"
      ></Button>
      <Button
        severity="danger"
        icon="mdi mdi-restore"
        label="Сбросить поиск"
        variant="text"
        raised
        @click="resetSearch"
      ></Button>
    </div>

    <div style="padding-left: 3px">
      <p v-if="newItem.name">{{ newItem.name }}</p>
      <p v-else class="b-text--secondary">Не выбрано</p>
    </div>
    <Divider />
    <section class="appliedList">
      <h5 class="b-heading">В списке:</h5>
      <TransitionGroup name="fade">
        <div class="appliedItem" v-for="item in storage" :key="item._id">
          <Button
            icon="mdi mdi-close"
            severity="secondary"
            rounded
            size="small"
            @click="storage.splice(storage.indexOf(item), 1)"
          ></Button>
          <span class="item-name">{{ item.name }} – {{ item.amount }} г</span>
        </div>
      </TransitionGroup>
      <br />
      <Button
        label="Очистить список"
        icon="mdi mdi-trash-can"
        severity="danger"
        variant="text"
        raised
        @click="reset"
      ></Button>
    </section>
  </section>
</template>

<style lang="scss">
.Meals {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .form {
    display: flex;
    gap: 0.5rem;
    align-items: baseline;
  }

  .search-container {
    position: relative;
    z-index: 100;
  }

  .searchResults {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    width: 100%;
  }

  .appliedList {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 32rem;

    .appliedItem {
      display: flex;
      align-items: start;
      gap: 0.5rem;

      .item-name {
        display: inline-block;
        margin-top: 5px;
      }
    }
  }
}
</style>
