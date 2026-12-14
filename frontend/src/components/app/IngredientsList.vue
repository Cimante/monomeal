<script setup lang="ts">
import { v4 as uuidv4 } from 'uuid';
import type { Ingredient, IngredientAmount, IngredientExtend } from '@/types/Ingredient';
import { ref, useTemplateRef, shallowRef, onBeforeMount, computed, watch } from 'vue';
import { useIngredientStore } from '@/store/ingredientStore';
import IngredientsService from '@/services/Ingredients';
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ScrollArea
} from '@/components/ui';
import Search from '@/components/app/SearchBar.vue';
import RangeNumbers from '@/components/app/layout/RangeNumbers.vue';

const { init } = defineProps<{
  init: IngredientAmount[];
}>();

const emit = defineEmits<{
  'update:list': [list: IngredientAmount[]];
}>();

const ingredientStore = useIngredientStore();

const list = ref<IngredientExtend[]>([]);
const searchResults = ref<Ingredient[]>([]);
const searchBar = useTemplateRef('searchBar');
const listboxKey = ref<string>(uuidv4());
const isDataLoaded = shallowRef(false);
const popoverShow = shallowRef(false);

const searchHandler = (query: string) => {
  isDataLoaded.value = false;
  popoverShow.value = false;

  if (query.length === 0) {
    searchResults.value = [];
    return;
  }
  IngredientsService.getIngredientsByName(query, true).then((res) => {
    changeListboxKey();
    searchResults.value = res;
    isDataLoaded.value = true;
    popoverShow.value = true;
  });
};

const applyHandler = (item: Ingredient) => {
  addToList([item]);
  if (searchBar.value) searchBar.value.clear();
  searchResults.value = [];
  popoverShow.value = false;
};

const removeIngredientHandler = (id: string) => {
  if (!list.value) return;
  list.value = list.value.filter((i) => i._id !== id);
};

const createIngredient = () => {
  if (!searchBar.value) return;

  const name = searchBar.value.query;
  IngredientsService.createEmptyIngredient(name).then((data) => {
    addToList([data]);
    if (searchBar.value) searchBar.value.clear();
    isDataLoaded.value = false;
    popoverShow.value = false;
  });
};

const addToList = (ingredients: Ingredient[]) => {
  const ingredientsExtend: IngredientExtend[] = ingredients.map((i) => {
    return {
      amount: {
        min: 0,
        max: 0
      },
      ...i
    };
  });
  list.value = [...(list.value ?? []), ...ingredientsExtend];
};

const loadInitialList = () => {
  if (!init) return;
  if (init.length > 0) {
    const result = Object.values(init).reduce((acc: Ingredient[], curr) => {
      const item = ingredientStore.getIngredientById(curr._id);
      item ? acc.push({ ...item, ...curr }) : console.warn('Нет ингредиента с таким ID');
      return acc;
    }, []);

    addToList(result);
  }
};

onBeforeMount(() => {
  ingredientStore.loadIngredients({
    onSuccess: loadInitialList
  });
});

const listGetter = computed((): IngredientAmount[] => {
  return list.value.map((item) => {
    return {
      _id: item._id,
      amount: item.amount
    };
  });
});

watch(listGetter, (list) => emit('update:list', list));
</script>

<template>
  <section class="IngredientsList">
    <div class="search-container">
      <Popover :open="isDataLoaded && popoverShow">
        <PopoverTrigger as-child>
          <Search ref="searchBar" @request="searchHandler">
            <template #title>Поиск ингредиентов по названию</template>
          </Search>
        </PopoverTrigger>
        <PopoverContent v-if="isDataLoaded && popoverShow" class="p-2">
          <div class="searchResult__list">
            <div
              class="searchResult__item flex items-center gap-1 rounded-md"
              v-for="ingredient in searchResults"
              :key="ingredient._id"
              @click="applyHandler(ingredient)"
            >
              <i class="mdi mdi-plus-circle-outline"></i>
              <p class="text-sm">{{ ingredient.name }}</p>
            </div>
            <div
              v-if="searchResults.length === 0"
              class="searchResult__item flex items-start gap-1 rounded-md"
              @click="createIngredient"
            >
              <i class="mdi mdi-plus-circle-outline mt-0.5"></i>
              <div class="flex flex-col">
                <span class="text-sm">Добавить новый ингредиент</span>
                <span class="text-xs">с названием «{{ searchBar?.query }}»</span>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>

    <ScrollArea class="h-140">
      <Table v-if="list && list.length > 0">
        <TableHeader>
          <TableRow>
            <TableHead></TableHead>
            <TableHead>Название</TableHead>
            <TableHead class="text-right">Количество</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="item in list" :key="item._id">
            <TableCell>
              <Button
                class="rounded-full cursor-pointer size-7"
                size="icon"
                variant="secondary"
                @click="removeIngredientHandler(item._id)"
              >
                <i class="mdi mdi-close"></i>
              </Button>
            </TableCell>
            <TableCell>
              <span>{{ item.name }}</span>
            </TableCell>
            <TableCell class="flex justify-end">
              <RangeNumbers v-model="item.amount" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <p v-else class="text-xs b-text--nullish">Нет добавленных ингредиентов</p>
    </ScrollArea>
  </section>
</template>

<style lang="scss">
.IngredientsList {
  display: flex;
  flex-direction: column;
  gap: 1rem;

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

.searchResult__item {
  padding: calc(var(--spacing) * 2);
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.2s;
  &:hover {
    background-color: color-mix(in oklab, var(--popover-foreground) 10%, transparent);
  }
}
</style>
