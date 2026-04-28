<script setup lang="ts">
import type { TAppliedIngredient } from '@/types/Recipe';
import type { IIngredient } from '@/types/Ingredient';
import { ref, useTemplateRef, shallowRef, onBeforeMount } from 'vue';
import { Listbox, DataTable, Column, Button, InputNumber } from 'primevue';
import IngredientsService from '@/services/Ingredients';
import Search from '@/components/Search.vue';
import createTemporalId from '@/ext/temporalId';

type TLocalIngredient = TAppliedIngredient & {
  _temporalId: number;
};

const props = defineProps({
  init: {
    type: Array<TAppliedIngredient>,
    required: false
  }
});

const list = ref<TLocalIngredient[]>([]);
const searchResults = ref<IIngredient[]>([]);
const searchBar = useTemplateRef('searchBar');
const listboxKey = ref(Math.random());
const isDataLoaded = shallowRef(false);

const searchHandler = (query: string) => {
  isDataLoaded.value = false;

  if (query.length === 0) {
    searchResults.value = [];
    return;
  }
  IngredientsService.getIngredientsByName(query, true).then((res) => {
    changeListboxKey();
    searchResults.value = res;
    isDataLoaded.value = true;
  });
};

const applyHandler = (item: TAppliedIngredient) => {
  const ingredient: TLocalIngredient = {
    ...item,
    _temporalId: createTemporalId()
  };

  list.value.push(ingredient);
  if (searchBar.value) searchBar.value.clear();
  searchResults.value = [];
};

const changeListboxKey = () => {
  listboxKey.value = createTemporalId();
};

const removeIngredientHandler = (item: TLocalIngredient) => {
  list.value = list.value.filter((i) => i._temporalId !== item._temporalId);
};

const createIngredient = () => {
  if (!searchBar.value) return;

  const name = searchBar.value.query;
  IngredientsService.createEmptyIngredient(name).then(() => {});
};

const getList = (): TAppliedIngredient[] => {
  return list.value.map((i) => {
    let { _temporalId, ...rest } = i;
    return rest;
  });
};

const loadInitialList = () => {
  if (!props.init) return;
  if (props.init.length > 0) {
    list.value = props.init.map((i) => {
      return {
        _temporalId: createTemporalId(),
        // amount: 0,
        ...i
      };
    });
  }
};

onBeforeMount(() => {
  loadInitialList();
});

defineExpose({ getList });
</script>

<template>
  <section class="AppliedIngredients">
    <div class="search-container">
      <Search ref="searchBar" @request="searchHandler" />

      <Listbox
        class="searchResults"
        v-show="searchResults.length > 0"
        :key="listboxKey"
        :options="searchResults"
        optionLabel="name"
        :highlightOnSelect="false"
        @change="applyHandler($event.value)"
      >
      </Listbox>

      <!-- <Listbox
        v-if="searchResults.length === 0 && isDataLoaded"
        class="searchResults"
        :options="['Создать ингредиент']"
        :highlightOnSelect="false"
        @change="createIngredient"
      >
        <template #option="slotProps">
          <div class="createIngredient">
            <i class="mdi mdi-plus-circle"></i>
            <span>
              {{ slotProps.option }}
              <br />
              <span class="b-text--secondary b-text--small">
                с названием «{{ searchBar?.query }}»
              </span>
            </span>
          </div>
        </template>
      </Listbox> -->
    </div>

    <Transition name="fade" mode="out-in">
      <DataTable v-if="list.length" class="ingredients-table" :value="list" size="small">
        <Column field="name" header="Название" style="width: 45%"> </Column>
        <Column field="amount" header="Количество, гр.">
          <template #body="slotProps">
            <InputNumber size="small" v-model="slotProps.data.amount" :min="0" />
          </template>
        </Column>
        <Column>
          <template #body="slotProps">
            <Button
              size="small"
              severity="secondary"
              icon="mdi mdi-close"
              @click="removeIngredientHandler(slotProps.data)"
            ></Button>
          </template>
        </Column>
      </DataTable>

      <p v-else class="b-text--nullish">Нет добавленных ингредиентов</p>
    </Transition>
  </section>
</template>

<style lang="scss">
.AppliedIngredients {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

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

  .createIngredient {
    display: flex;
    gap: 0.3rem;

    span {
      line-height: 1;
    }
  }
}
</style>
