<script setup lang="ts">
import type { IIngredient, TFilledIngredient } from '@/types/Ingredient';
import { ref, useTemplateRef, shallowRef, onBeforeMount, watch } from 'vue';
import { Listbox, DataTable, Column } from 'primevue';
import { Button, Input } from '@/components/ui';
import IngredientsService from '@/services/Ingredients';
import Search from '@/components/app/SearchBar.vue';
import { v4 as uuidv4 } from 'uuid';

const props = defineProps({
  init: {
    type: Array<TFilledIngredient>,
    required: false
  }
});

const emit = defineEmits(['change']);

const list = ref<TFilledIngredient[]>([]);
const searchResults = ref<IIngredient[]>([]);
const searchBar = useTemplateRef('searchBar');
const listboxKey = ref<string>(uuidv4());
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

const applyHandler = (item: IIngredient) => {
  const ingredient = {
    ...item,
    amount: 0,
    _temporalId: uuidv4()
  };

  list.value.push(ingredient);
  if (searchBar.value) searchBar.value.clear();
  searchResults.value = [];
};

const changeListboxKey = () => {
  listboxKey.value = uuidv4();
};

const removeIngredientHandler = (tepmoralId: string) => {
  list.value = list.value.filter((i) => i._temporalId !== tepmoralId);
};

const createIngredient = () => {
  if (!searchBar.value) return;

  const name = searchBar.value.query;
  IngredientsService.createEmptyIngredient(name).then((res) => {
    const newItem = {
      _temporalId: uuidv4(),
      amount: 0,
      ...res.data
    };
    list.value.push(newItem);
    if (searchBar.value) searchBar.value.clear();
    isDataLoaded.value = false;
  });
};

const loadInitialList = () => {
  if (!props.init) return;
  if (props.init.length > 0) {
    list.value = props.init.map((i: TFilledIngredient) => {
      return Object.assign({ _temporalId: uuidv4() }, i);
    });
  }
};

onBeforeMount(() => {
  loadInitialList();
});

watch(
  list,
  (newList) => {
    emit('change', newList);
  },
  {
    deep: true
  }
);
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

      <Transition name="fade" mode="out-in">
        <Listbox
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
        </Listbox>
      </Transition>
    </div>

    <Transition name="fade" mode="out-in">
      <DataTable v-if="list.length" class="ingredients-table" :value="list" size="small">
        <Column>
          <template #body="slotProps">
            <Button
              size="icon"
              variant="outline"
              class="rounded-full"
              @click="removeIngredientHandler(slotProps.data._temporalId)"
            >
              <i class="mdi mdi-close"></i>
            </Button>
          </template>
        </Column>
        <Column field="name" header="Название" style="width: 45%"> </Column>
        <Column field="amount" header="Количество, гр.">
          <template #body="slotProps">
            <Input type="number" v-model="slotProps.data.amount" :min="0" />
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
