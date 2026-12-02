<script setup lang="ts">
import type { Ingredient } from '@/types/Ingredient';
import { useStore as useIngredientStore } from '@/store/ingredientStore';
import useModalStore from '@/composables/useModalStore';
import { useConfirm, useToast } from 'primevue';
import IngredientsService from '@/services/Ingredients';
import IngredientDialog from '@/components/dialogs/IngredientDialog.vue';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import { columns } from '@/components/app/Ingredients/columns';

const emit = defineEmits<{
  edit: [item: Ingredient['_id']];
  delete: [item: Ingredient['_id']];
}>();

const store = useIngredientStore();
store.loadIngredients();

const modalStore = useModalStore();
const confirm = useConfirm();
const toast = useToast();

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

const updateIngredient = async (payload: Ingredient): Promise<void> => {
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
</script>

<template>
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
</template>
