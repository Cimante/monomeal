<script setup lang="ts">
import type { IIngredient } from '@/types/Ingredient';

import { shallowRef, reactive } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import { Listbox, IftaLabel, InputNumber, Button, Divider } from 'primevue';
import { v4 as uuidv4 } from 'uuid';
import IngredientsService from '@/services/Ingredients';
import Search from '@/components/Search.vue';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const searchResults = shallowRef<IIngredient[]>([]);
const listboxKey = shallowRef<string>(uuidv4());
const newItem = reactive<TNewItem>({
  _id: '',
  name: '',
  amount: 0
});

const searchHandler = (query: string) => {
  IngredientsService.getIngredientsByName(query).then((res) => (searchResults.value = res.data));
};

const selectHandler = (item: IIngredient) => {
  newItem._id = String(item._id);
  newItem.name = item.name;
  newItem.amount = 0;

  searchResults.value = [];
  listboxKey.value = uuidv4();
};

const add = () => {
  storage.value.push({ ...newItem });
  newItemReset();
};

const newItemReset = () => {
  newItem._id = '';
  newItem.name = '';
  newItem.amount = 0;
};

const reset = () => {
  storage.value = [];
  newItemReset();

  listboxKey.value = uuidv4();
  searchResults.value = [];
};
</script>

<template>
  <section class="Meals">
    <div class="form">
      <div class="search-container">
        <Search @request="searchHandler">
          <template #title>Поиск по названию</template>
        </Search>

        <Listbox
          class="searchResults"
          v-show="searchResults.length > 0"
          :key="listboxKey"
          :options="searchResults"
          optionLabel="name"
          :highlightOnSelect="false"
          @change="selectHandler($event.value)"
        />
      </div>
      <IftaLabel class="form-item">
        <InputNumber id="amount" v-model="newItem.amount" :min="0" :maxFractionDigits="0" fluid />
        <label for="amount">Количество, гр.</label>
      </IftaLabel>
      <Button
        label="Добавить"
        icon="mdi mdi-plus-circle-outline"
        severity="success"
        @click="add"
      ></Button>
      <Button label="Сбросить" icon="mdi mdi-restore" severity="danger" @click="reset"></Button>
    </div>

    <div>
      <p v-if="newItem.name">{{ newItem.name }}</p>
      <p class="b-text--secondary" v-else>Не выбрано</p>
    </div>

    <section class="appliedList">
      <Divider />
      <h5 class="b-heading">В списке:</h5>
      <div v-for="item in storage" :key="item._id">
        <span>{{ item.name }} - {{ item.amount }} гр.</span>
      </div>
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
  }

  .search-container {
    position: relative;
  }

  .searchResults {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 1;
    width: 100%;
  }
}
</style>
