<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import { useConfirm } from 'primevue';
import { toast } from 'vue-sonner';

import { Separator } from '@/components/ui';
import useModalStore from '@/composables/useModalStore';
import IngredientsService from '@/services/Ingredients';

import Search from '@/components/app/SearchBar.vue';
import IngredientDialog from '@/components/dialogs/IngredientDialog.vue';

import { useStore as useIngredientStore } from '@/store/ingredientStore';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import { columns } from '@/components/app/Ingredients/columns';

const store = useIngredientStore();
store.loadIngredients();

const modalStore = useModalStore();
const confirm = useConfirm();

const searchHandler = (query: string) => {
  const promise =
    query.length === 0
      ? IngredientsService.getIngredients()
      : IngredientsService.getIngredientsByName(query);
  promise.then((res) => (store.ingredients = res.data));
};

const emit = defineEmits<{
  edit: [item: Ingredient['_id']];
  delete: [item: Ingredient['_id']];
}>();

const handleEdit = (id: Ingredient['_id']) => {
  if (!id) return;

  const target = store.getIngredientById(id);
  if (target === null) {
    throw new Error('Ингредиент не найден');
  }
  openEditModal(target);
};

const openEditModal = (payload: Ingredient) => {
  modalStore.openModal({
    title: 'Редактирование ингредиента',
    component: IngredientDialog,
    width: 960,
    props: {
      init: payload,
      onCancel: handleCancel,
      onApply: (payload: Ingredient) => {
        updateIngredient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const handleDelete = (id: Ingredient['_id']) => {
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

const deleteIngredient = async (id: Ingredient['_id']) => {
  IngredientsService.deleteIngredient(id)
    .then(() => {
      // toast.add({
      //   severity: 'success',
      //   summary: 'Успешно',
      //   detail: 'Ингредиент удален',
      //   life: 4000
      // });
      toast.success('Ингредиент удален');
      store.removeIngredient(id);
    })
    .catch(() => {
      // toast.add({
      //   severity: 'error',
      //   summary: 'Ошибка',
      //   detail: 'Ингредиент не удален',
      //   life: 4000
      // });
      toast.error('Ошибка: Ингредиент не был удален');
    });
};

const updateIngredient = async (payload: Ingredient): Promise<void> => {
  const { _id, ...data } = payload;

  if (!_id) {
    // const newLocal = toast.add({
    //   severity: 'error',
    //   summary: 'Ошибка',
    //   detail: 'Нет ID нутриента',
    //   life: 4000
    // });
    toast.error('Ошибка: Нет ID нутриента');
    return Promise.reject();
  }

  return IngredientsService.updateIngredient(_id, data)
    .then((res) => {
      store.replaceIngredient(res.data);
    })
    .then(() => {
      // toast.add({
      //   severity: 'success',
      //   summary: 'Успешно',
      //   detail: 'Ингредиент обновлен',
      //   life: 4000
      // });
      toast.success('Ингредиент обновлен');
    })
    .catch((err) => {
      // toast.add({
      //   severity: 'error',
      //   summary: 'Ингредиент не обновлен',
      //   detail: err.message,
      //   life: 4000
      // });
      toast.error('Ошибка: Ингредиент не был обновлен');
    });
};

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление ингредиента',
    component: IngredientDialog,
    width: 960,
    props: {
      onCancel: handleCancel,
      onApply: (payload: Ingredient) => {
        createIngredient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const createIngredient = async (payload: Ingredient): Promise<void> => {
  return IngredientsService.createIngredient(payload)
    .then(() => {
      // toast.add({
      //   severity: 'success',
      //   summary: 'Успешно',
      //   detail: 'Ингредиент создан',
      //   life: 4000
      // });
      toast.success('Ингредиент создан');
      store.loadIngredients();
    })
    .catch(() => {
      // toast.add({
      //   severity: 'error',
      //   summary: 'Ошибка',
      //   detail: 'Ингредиент не создан',
      //   life: 4000
      // });
      toast.error('Ошибка: Ингредиент не был создан');
    });
};

const handleCancel = () => {
  modalStore.closeTopModal();
};
</script>

<template>
  <section>
    <h1 class="b-heading">Ингредиенты</h1>
    <Separator class="my-5" />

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
      :data="store.ingredients"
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
