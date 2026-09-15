<script setup lang="ts">
import { shallowRef, onMounted, computed } from 'vue';
import { Divider, Select } from 'primevue';
import { useToast, useConfirm } from 'primevue';

import type { INutrient } from '@/types/Nutrient';

import { useStore } from '@/store/nutrientStore';
import { useStore as userStore } from '@/store/userStore';
import NutrientsService from '@/services/Nutrients';
import useModalStore from '@/composables/useModalStore';
import NutrientDialog from '@/components/dialogs/NutrientDialog.vue';
import DataTable from '@/components/DataTable.vue';

import { nutrientTypeDict } from '@/ext/dicts';

const store = useStore();
const uStore = userStore();
const modalStore = useModalStore();
const toast = useToast();
const confirm = useConfirm();

const typeFilter = shallowRef(null);
const options = Object.entries(nutrientTypeDict).map(([key, value]) => ({
  label: value,
  value: key
}));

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

const dataColumns = computed(() => {
  const d = [
    {
      field: 'name',
      header: 'Название'
    }
  ];
  if (uStore.currentUser) d.push({ field: 'daily_rate', header: 'Дневная норма' });
  return d.concat([
    {
      field: 'units',
      header: 'Единицы измерения'
    },
    {
      field: 'alias',
      header: 'Прочие названия'
    }
  ]);
});

const nutrientsLocal = computed(() => {
  return store.nutrients.map((n) => {
    if (!uStore.currentUser) return n;
    const r = uStore.currentUser.dailyRates[n.name] || null;
    console.log(uStore.currentUser);
    return {
      ...n,
      daily_rate: `${r?.min || 0} – ${r?.max || 0}`
    };
  });
});

const nutrientsFiltered = computed(() => {
  if (nutrientsLocal.value.length === 0) return [];
  if (typeFilter.value) {
    return nutrientsLocal.value.filter((nutrient) => nutrient.type === typeFilter.value);
  }
  console.log(nutrientsLocal.value);
  return nutrientsLocal.value;
});

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление нутриента',
    component: NutrientDialog,
    width: 960,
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

const handleEdit = (id: string) => {
  if (!id) return;

  const res = store.getNutrientById(id);
  if (res === null) {
    throw new Error('Нутриент не найден');
  }
  openEditModal(res);
};

const openEditModal = (payload: INutrient) => {
  modalStore.openModal({
    title: 'Редактирование нутриента',
    component: NutrientDialog,
    width: 960,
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

const handleDelete = (id: string) => {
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
    accept: () => deleteNutrient(id),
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
          :showClear="typeFilter !== 'All'"
        ></Select>
      </template>
    </DataTable>
  </section>
</template>
