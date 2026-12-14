<script setup lang="ts">
import type { Recipe } from '@/types/Recipe';
import { onMounted } from 'vue';
import { Separator, Button } from '@/components/ui';
import { useConfirm } from '@/composables/useConfirm';
import { toast } from 'vue-sonner';

import useModalStore from '@/composables/useModalStore';
import { useRecipeStore } from '@/store/recipeStore';
import { columns } from '@/ext/dataColumns/recipes';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import RecipeDialog from '@/components/dialogs/RecipeDialog.vue';
import RecipesService from '@/services/Recipes';
import Search from '@/components/app/SearchBar.vue';

const store = useRecipeStore();
const modalStore = useModalStore();
const { confirm } = useConfirm();

const loadRecipes = () => {
  store.loadRecipes({
    onError: (err) => {
      toast.error(err.message);
    }
  });
};

const searchHandler = (query: string) => {
  const promise =
    query.length === 0 ? RecipesService.getRecipes() : RecipesService.getRecipesByName(query);
  promise.then((res) => (store.recipes = res.data));
};

onMounted(() => {
  loadRecipes();
});

const handleAdd = () => {
  modalStore.openModal({
    component: RecipeDialog,
    title: 'Добавление рецепта',
    width: 1200,
    props: {
      onApply: (payload: Recipe) => {
        Promise.all([createRecipe(payload)])
          .then(() => modalStore.closeTopModal())
          .finally(loadRecipes);
      },
      onCancel: modalStore.closeTopModal
    }
  });
};

const createRecipe = async (payload: Recipe) => {
  return RecipesService.createRecipe(payload)
    .then(() => {
      toast.success('Рецепт добавлен');
    })
    .then(() => {
      loadRecipes();
      Promise.resolve();
    })
    .catch(() => {
      toast.error('Не удалось добавить рецепт');
      Promise.reject();
    });
};

const handleEdit = (id: string) => {
  RecipesService.getRecipeById(id)
    .then((res) => {
      modalStore.openModal({
        component: RecipeDialog,
        title: 'Редактирование рецепта',
        width: 1200,
        props: {
          init: res.data,
          onApply: (payload: Recipe) => {
            Promise.all([updateRecipe(payload)])
              .then(() => modalStore.closeTopModal())
              .finally(loadRecipes);
          },
          onCancel: modalStore.closeTopModal
        }
      });
    })
    .catch(() => {
      toast.error('Не удалось получить рецепт');
    });
};

const updateRecipe = async (payload: Recipe) => {
  const { _id, ...data } = payload;
  if (!_id) return Promise.reject('Recipe has no ID');

  return RecipesService.updateRecipe(_id, data)
    .then((res) => {
      store.replaceRecipe(res.data);
    })
    .then(() => {
      toast.success('Рецепт успешно обновлен');
    })
    .catch((e) => {
      toast.error(e.message);
    });
};

const handleDelete = async (id: string) => {
  const ok = await confirm({
    title: 'Подтверждение',
    description: 'Вы действительно хотите удалить рецепт?',
    confirmText: 'Удалить'
  });
  if (!ok) return;

  deleteRecipe(id);
};

const deleteRecipe = (id: string) => {
  RecipesService.deleteRecipe(id)
    .then(() => {
      toast.success('Рецепт удален');
    })
    .then(() => {
      store.removeRecipe(id);
    })
    .catch(() => {
      toast.error('Рецепт не был удален');
    });
};
</script>

<template>
  <section class="Recipes">
    <h1 class="b-heading">Рецепты</h1>
    <Separator class="my-4" />

    <div class="flex w-full gap-2 justify-between items-end mb-3">
      <Search @request="searchHandler" class="w-80">
        <template #title>Поиск по названию</template>
      </Search>

      <Button size="sm" class="flex gap-1" @click="handleAdd">
        <i class="mdi mdi-plus-circle-outline"></i>
        <span>Добавить</span>
      </Button>
    </div>

    <DataTable
      :columns="columns"
      :data="store.recipes"
      :get-row-id="(row) => row._id"
      :initial-sorting="[{ id: 'name', desc: false }]"
    >
      <template #actions="{ row }">
        <Button size="sm" aria-label="Изменить" @click="handleEdit(row._id)">
          <i class="mdi mdi-text-box-edit-outline"></i>
          <span>Изменить</span>
        </Button>
        <Button size="sm" aria-label="Удалить" @click="handleDelete(row._id)">
          <i class="mdi mdi-close"></i>
          <span>Удалить</span>
        </Button>
      </template>
    </DataTable>
  </section>
</template>

<style lang="scss">
.Recipes {
  .table-tags {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }
}
</style>
