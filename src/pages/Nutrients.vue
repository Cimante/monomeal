<script setup lang="ts">
import { shallowRef, onMounted, computed } from 'vue';
import { Divider, Select } from 'primevue';
import { useToast, useConfirm } from 'primevue';

import type { INutrient } from '@/types/Nutrient';

import { useStore } from '@/store/nutrientStore';
import NutrientsService from '@/services/Nutrients';
import useModalStore from '@/composables/useModalStore';
import NutrientDialog from '@/components/dialogs/NutrientDialog.vue';
import DataTable from '@/components/DataTable.vue';

const store = useStore();
const modalStore = useModalStore();
const toast = useToast();
const confirm = useConfirm();

const typeFilter = shallowRef('All');
const options = [
  {
    label: 'Все',
    value: 'All'
  },
  {
    label: 'Аминокислоты',
    value: 'amino'
  },
  {
    label: 'Макронутриенты',
    value: 'macro'
  },
  {
    label: 'Жирорастворимые витамины',
    value: 'lipid_vit'
  },
  {
    label: 'Водорастворимые витамины',
    value: 'aqua_vit'
  },
  {
    label: 'Минералы',
    value: 'minerals'
  }
];

const dataColumns = [
  {
    field: 'name',
    header: 'Название'
  },
  {
    field: 'units',
    header: 'Единицы измерения'
  },
  {
    field: 'daily_rate',
    header: 'Дневная норма'
  },
  {
    field: 'alias',
    header: 'Прочие названия'
  }
];

const loadNutrients = () => {
  store.loadNutrients({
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
  loadNutrients();
});

const nutrientsFiltered = computed(() => {
  if (store.nutrients.length === 0) return [];
  if (typeFilter.value !== 'All') {
    return store.nutrients.filter((nutrient) => nutrient.type === typeFilter.value);
  }
  return store.nutrients;
});

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление нутриента',
    component: NutrientDialog,
    props: {
      onCancel: handleCancel,
      onApply: (payload: INutrient) => {
        createNutrient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const createNutrient = async (payload: INutrient): Promise<void> => {
  return NutrientsService.createNutrient(payload)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Нутриент добавлен',
        life: 4000
      });
    })
    .then(loadNutrients)
    .catch((err) => {
      toast.add({
        severity: 'error',
        summary: 'Не удалось добавить нутриент',
        detail: err.message,
        life: 4000
      });
    });
};

const handleEdit = (payload: INutrient) => {
  modalStore.openModal({
    title: 'Редактирование нутриента',
    component: NutrientDialog,
    props: {
      init: payload,
      onCancel: handleCancel,
      onApply: (payload: INutrient) => {
        updateNutrient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const updateNutrient = async (payload: INutrient): Promise<void> => {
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

  return NutrientsService.updateNutrient(_id, data)
    .then((res) => {
      store.replaceNutrient(res.data);
    })
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Нутриент обновлен',
        life: 4000
      });
    })
    .catch((err) => {
      toast.add({
        severity: 'error',
        summary: 'Не удалось обновить нутриент',
        detail: err.message,
        life: 4000
      });
    });
};

const handleDelete = (payload: INutrient) => {
  confirm.require({
    message: 'Вы действительно хотите удалить нутриент?',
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
      const id = payload._id;
      if (id) deleteNutrient(id);
    },
    reject: () => {}
  });
};

const deleteNutrient = (id: string) => {
  NutrientsService.deleteNutrient(id)
    .then(() => {
      toast.add({
        severity: 'success',
        summary: 'Успешно',
        detail: 'Нутриент удален',
        life: 4000
      });
    })
    .then(() => {
      store.removeNutrient(id);
    })
    .catch(() => {
      toast.add({
        severity: 'error',
        summary: 'Ошибка',
        detail: 'Нутриент не удален',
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
    <h1 class="b-heading">Нутриенты</h1>
    <p>Здесь будет выводится список всех нутриентов</p>
    <p>Пока что дневные нормы расчитаны на 88 кг, как бодибилдеру, и/или по минимальной границе.</p>
    <Divider />

    <DataTable
      :data="nutrientsFiltered"
      :columns="dataColumns"
      :loading="store.loadingState"
      @add="handleAdd"
      @edit="handleEdit"
      @delete="handleDelete"
    >
      <template #header-left>
        <Select
          v-model="typeFilter"
          :options="options"
          optionLabel="label"
          optionValue="value"
          placeholder="Выбрать раздел"
          size="small"
        ></Select>
      </template>
    </DataTable>
  </section>
</template>
