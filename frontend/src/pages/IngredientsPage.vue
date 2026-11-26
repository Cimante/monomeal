<script setup lang="ts">
import { onMounted } from 'vue';
import { Separator } from '@/components/ui';
import { useToast, useConfirm } from 'primevue';

import { useStore } from '@/store/ingredientStore';
import useModalStore from '@/composables/useModalStore';
import IngredientsService from '@/services/Ingredients';

import DataTable from '@/components/app/DataTable.vue';
import Search from '@/components/app/SearchBar.vue';
import IngredientDialog from '@/components/dialogs/IngredientDialog.vue';
import type { IIngredient } from '@/types/Ingredient';

const store = useStore();
const modalStore = useModalStore();
const toast = useToast();
const confirm = useConfirm();
const dataColumns = [
  {
    field: 'name',
    header: 'Название'
  },
  {
    field: 'labels',
    header: 'Метки'
  },
  {
    field: 'isNew',
    header: 'Новый'
  }
];

onMounted(() => {
  store.loadIngredients();
});

const searchHandler = (query: string) => {
  const promise =
    query.length === 0
      ? IngredientsService.getIngredients()
      : IngredientsService.getIngredientsByName(query);
  promise.then((res) => (store.ingredients = res.data));
};

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление ингредиента',
    component: IngredientDialog,
    width: 960,
    props: {
      onCancel: handleCancel,
      onApply: (payload: IIngredient) => {
        createIngredient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const createIngredient = async (payload: IIngredient): Promise<void> => {
  return IngredientsService.createIngredient(payload)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Ингредиент создан',
        life: 4000
      });
      store.loadIngredients();
    })
    .catch(() => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: 'Ингредиент не создан',
        life: 4000
      });
    });
};

const handleEdit = (id: string) => {
  if (!id) return;

  const target = store.getIngredientById(id);
  if (target === null) {
    throw new Error('Ингредиент не найден');
  }
  openEditModal(target);
};

const openEditModal = (payload: IIngredient) => {
  modalStore.openModal({
    title: 'Редактирование ингредиента',
    component: IngredientDialog,
    width: 960,
    props: {
      init: payload,
      onCancel: handleCancel,
      onApply: (payload: IIngredient) => {
        updateIngredient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const updateIngredient = async (payload: IIngredient): Promise<void> => {
  const { _id, ...data } = payload;

  if (!_id) {
    toast.add({
      severity: 'error',
      summary: 'Ошибка',
      detail: 'Нет ID нутриента',
      life: 4000
    });
    return Promise.reject();
  }

  return IngredientsService.updateIngredient(_id, data)
    .then((res) => {
      store.replaceIngredient(res.data);
    })
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Ингредиент обновлен',
        life: 4000
      });
    })
    .catch((err) => {
      toast.add({
        severity: 'error',
        summary: 'Ингредиент не обновлен',
        detail: err.message,
        life: 4000
      });
    });
};

const handleDelete = (id: string) => {
  confirm.require({
    message: 'Вы действительно хотите удалить ингредиент?',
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
    accept: () => deleteIngredient(id),
    reject: () => {}
  });
};

const deleteIngredient = async (id: string) => {
  IngredientsService.deleteIngredient(id)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Ингредиент удален',
        life: 4000
      });
      store.removeIngredient(id);
    })
    .catch(() => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: 'Ингредиент не удален',
        life: 4000
      });
    });
};

const handleCancel = () => {
  modalStore.closeTopModal();
};
</script>

<template>
  <section>
    <h1 class="b-heading">Ингредиенты</h1>
    <Separator class="my-2" />

    <DataTable
      :data="store.ingredients"
      :columns="dataColumns"
      :loading="store.loadingState"
      @add="handleAdd"
      @edit="handleEdit"
      @delete="handleDelete"
    >
      <template #header-left>
        <Search @request="searchHandler" class="w-60">
          <template #title>Поиск по названию</template>
        </Search>
      </template>
    </DataTable>
  </section>
</template>
