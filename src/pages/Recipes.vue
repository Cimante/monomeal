<script setup lang="ts">
import type { IRecipe } from '@/types/Recipe';
import { onMounted } from 'vue';
import { Divider } from 'primevue';
import { useToast, useConfirm, Tag } from 'primevue';

import useModalStore from '@/composables/useModalStore';
import { useStore } from '@/store/recipeStore';
import DataTable from '@/components/DataTable.vue';
import RecipeDialog from '@/components/dialogs/RecipeDialog.vue';
import RecipesService from '@/services/Recipes';

const store = useStore();
const modalStore = useModalStore();
const toast = useToast();
const confirm = useConfirm();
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

const loadRecipes = () => {
  store.loadRecipes({
    onError: (err) => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: err.message,
        life: 4000
      });
    }
  });
};

onMounted(() => {
  loadRecipes();
});

const handleAdd = () => {
  modalStore.openModal({
    component: RecipeDialog,
    title: 'Добавление рецепта',
    width: 960,
    props: {
      onApply: (payload: IRecipe) => {
        createRecipe(payload).then(() => modalStore.closeTopModal());
      },
      onCancel: modalStore.closeTopModal
    }
  });
};

const createRecipe = async (payload: IRecipe) => {
  return RecipesService.createRecipe(payload)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Рецепт добавлен',
        life: 3000
      });
    })
    .then(loadRecipes)
    .catch((err) => {
      toast.add({
        severity: 'error',
        summary: 'Не удалось добавить рецепт',
        detail: err.message,
        life: 3000
      });
    });
};

const handleEdit = (_id: string) => {
  RecipesService.getRecipeById(_id)
    .then((res) => {
      modalStore.openModal({
        component: RecipeDialog,
        title: 'Редактирование рецепта',
        width: 1200,
        props: {
          init: res.data,
          onApply: (payload: IRecipe) => {
            updateRecipe(payload).then(() => modalStore.closeTopModal());
          },
          onCancel: modalStore.closeTopModal
        }
      });
    })
    .catch((err) => {
      toast.add({
        severity: 'error',
        summary: 'Не удалось обновить рецепт',
        detail: err.message,
        life: 4000
      });
    });
};

const updateRecipe = async (payload: IRecipe) => {
  const { _id, ...data } = payload;
  if (!_id) return Promise.reject('Recipe has no ID');

  return RecipesService.updateRecipe(_id, data)
    .then((res) => {
      store.replaceRecipe(res.data);
    })
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Рецепт успешно обновлен',
        life: 4000
      });
    })
    .catch((e) => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: e.message,
        life: 4000
      });
    });
};

const handleDelete = (payload: IRecipe) => {
  confirm.require({
    message: 'Вы действительно хотите удалить рецепт?',
    header: 'Подтверждение',
    icon: 'mdi mdi-alert-circle',
    rejectLabel: 'Отмена',
    rejectProps: {
      label: 'Отмена',
      severity: 'secondary'
    },
    acceptProps: {
      label: 'Удалить',
      severity: 'danger'
    },
    accept: () => {
      if (!payload._id) return;
      deleteRecipe(payload._id);
    },
    reject: () => {}
  });
};

const deleteRecipe = (id: string) => {
  RecipesService.deleteRecipe(id)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Рецепт удален',
        life: 4000
      });
    })
    .then(() => {
      store.removeRecipe(id);
    })
    .catch(() => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: 'Рецепт не удален',
        life: 4000
      });
    });
};
</script>

<template>
  <section class="Recipes">
    <h1 class="b-heading">Рецепты</h1>
    <Divider />

    <DataTable
      :data="store.recipes"
      :columns="dataColumns"
      :loading="store.loadingState"
      @add="handleAdd"
      @edit="($event) => handleEdit($event._id)"
      @delete="handleDelete"
    >
      <template #labels="slotProps">
        <div class="table-tags">
          <Tag
            v-for="(item, idx) in slotProps.data"
            :key="`${item}-${idx}`"
            :value="item"
            severity="secondary"
            size="small"
            rounded
          />
        </div>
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
