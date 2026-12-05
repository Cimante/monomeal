<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import { shallowRef, reactive, useTemplateRef } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import IngredientsService from '@/services/Ingredients';
import {
  Button,
  Input,
  Label,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Separator
} from '@/components/ui';
import Search from '@/components/app/SearchBar.vue';

type TNewItem = {
  _id: string;
  name: string;
  amount: number;
};

const storage = useLocalStorage<TNewItem[]>('meals', [], { mergeDefaults: true });
const searchResults = shallowRef<Ingredient[]>([]);
const newItem = reactive<TNewItem>({
  _id: '',
  name: '',
  amount: 0
});
const search = useTemplateRef('search');
const isDataLoaded = shallowRef(false);
const popoverShow = shallowRef(false);

const searchHandler = (query: string) => {
  if (query.length === 0) {
    popoverShow.value = false;
    isDataLoaded.value = false;
    return;
  }

  isDataLoaded.value = false;
  IngredientsService.getIngredientsByName(query)
    .then((res) => {
      searchResults.value = res.data;
      popoverShow.value = true;
    })
    .finally(() => {
      isDataLoaded.value = true;
    });
};

const selectHandler = (item: Ingredient) => {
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
</script>

<template>
  <section class="Meals flex gap-2 flex-col">
    <div class="form">
      <div class="search-container">
        <Transition name="fade" @onAfterLeave="resetSearch">
          <Popover :open="isDataLoaded && popoverShow">
            <PopoverTrigger as-child>
              <Search ref="search" @request="searchHandler">
                <template #title>Поиск среди ингредиентов по названию</template>
              </Search>
            </PopoverTrigger>
            <PopoverContent v-if="isDataLoaded && popoverShow" class="p-1">
              <ul class="searchResult__list flex flex-col">
                <li
                  class="searchResult__item flex items-center gap-1 p-2 rounded-md hover:bg-accent cursor-pointer"
                  v-for="ingredient in searchResults"
                  :key="ingredient._id"
                  @click="selectHandler(ingredient)"
                >
                  <i class="mdi mdi-plus-circle-outline"></i>
                  <p class="text-sm">{{ ingredient.name }}</p>
                </li>
                <div
                  v-if="searchResults.length === 0"
                  class="searchResult__item flex items-start gap-1 rounded-md"
                >
                  <span class="text-sm">Ингредиентов не найдено</span>
                </div>
              </ul>
            </PopoverContent>
          </Popover>
        </Transition>
      </div>
      <div class="form-item">
        <Label for="amount" class="mb-2">Количество, гр.</Label>
        <Input
          id="amount"
          type="number"
          v-model="newItem.amount"
          :min="0"
          :maxFractionDigits="0"
          fluid
        />
      </div>
      <Button size="sm" @click="add">
        <span><i class="mdi mdi-plus-circle-outline"></i>&nbsp;Добавить</span>
      </Button>
      <Button size="sm" variant="ghost" @click="resetSearch">
        <span><i class="mdi mdi-restore"></i>&nbsp;Сбросить поиск</span>
      </Button>
    </div>

    <div class="pl-1">
      <span v-if="newItem.name">{{ newItem.name }}</span>
      <span v-else class="b-text--secondary">Не выбрано</span>
    </div>
    <Separator class="my-2" />
    <section class="appliedList">
      <h5 class="b-heading">В списке:</h5>
      <TransitionGroup name="fade">
        <div class="appliedItem" v-for="item in storage" :key="item._id">
          <Button
            class="rounded-full"
            variant="ghost"
            size="icon"
            @click="storage.splice(storage.indexOf(item), 1)"
          >
            <i class="mdi mdi-close"></i>
          </Button>
          <span class="item-name">{{ item.name }} – {{ item.amount }} г</span>
        </div>
      </TransitionGroup>
      <br />
      <Button variant="ghost" @click="reset">
        <span><i class="mdi mdi-trash-can"></i>&nbsp;Очистить список </span>
      </Button>
    </section>
  </section>
</template>

<style lang="scss">
.Meals {
  .form {
    display: flex;
    gap: 0.5rem;
    align-items: flex-end;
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

    .appliedItem {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  }
}
</style>
