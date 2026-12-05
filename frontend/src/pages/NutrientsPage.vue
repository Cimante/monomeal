<script setup lang="ts">
import { shallowRef, onMounted } from 'vue';
import { Separator, Button } from '@/components/ui';
import { useConfirm } from '@/composables/useConfirm';
import { toast } from 'vue-sonner';

import type { Nutrient } from '@/types/Nutrient';

import { useNutrientStore } from '@/store/nutrientStore';
// import { useUserStore } from '@/store/userStore';
import NutrientsService from '@/services/Nutrients';
import useModalStore from '@/composables/useModalStore';
import NutrientDialog from '@/components/dialogs/NutrientDialog.vue';
import { columns } from '@/ext/dataColumns/nutrients';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import Search from '@/components/app/SearchBar.vue';

// import { nutrientTypeDict } from '@/ext/dicts';

const nStore = useNutrientStore();
// const uStore = useUserStore();
const modalStore = useModalStore();
const { confirm } = useConfirm();

const typeFilter = shallowRef(null);

const loadNutrients = () => {
  nStore.loadNutrients({
    onError: (err) => {
      toast.error(err.message);
    }
  });
};

const searchHandler = (query: string) => {
  const promise =
    query.length === 0
      ? NutrientsService.getNutrients()
      : NutrientsService.getNutrientsByName(query);
  promise.then((res) => (nStore.nutrients = res.data));
};

onMounted(() => {
  loadNutrients();
});

// const nutrientsLocal = computed(() => {
//   return store.nutrients.map((n) => {
//     if (!uStore.currentUser) return n;
//     const r = uStore.currentUser.dailyRates?.[n.name] || null;
//     return {
//       ...n,
//       daily_rate: `${r?.min || 0} – ${r?.max || 0}`
//     };
//   });
// });

// const nutrientsFiltered = computed(() => {
//   if (nutrientsLocal.value.length === 0) return [];
//   if (typeFilter.value) {
//     return nutrientsLocal.value.filter((nutrient) => nutrient.type === typeFilter.value);
//   }
//   return nutrientsLocal.value;
// });

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление нутриента',
    component: NutrientDialog,
    width: 960,
    props: {
      onCancel: handleCancel,
      onApply: (payload: Nutrient) => {
        createNutrient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const createNutrient = async (payload: Nutrient): Promise<void> => {
  return NutrientsService.createNutrient(payload)
    .then(() => {
      toast.success('Нутриент добавлен');
    })
    .then(loadNutrients)
    .catch(() => {
      toast.error('Не удалось добавить нутриент');
    });
};

const handleEdit = (id: string) => {
  if (!id) return;

  const res = nStore.getNutrientById(id);
  if (res === null) {
    // throw new Error('Нутриент не найден');
    toast.error(`Нутриент ${id} не найден`);
  }
  openEditModal(res);
};

const openEditModal = (payload: Nutrient) => {
  modalStore.openModal({
    title: 'Редактирование нутриента',
    component: NutrientDialog,
    width: 960,
    props: {
      init: payload,
      onCancel: handleCancel,
      onApply: (payload: Nutrient) => {
        updateNutrient(payload).then(() => modalStore.closeTopModal());
      }
    }
  });
};

const updateNutrient = async (payload: Nutrient): Promise<void> => {
  const { _id, ...data } = payload;
  if (!_id) {
    toast.error('Нет ID нутриента');
    return Promise.reject();
  }

  return NutrientsService.updateNutrient(_id, data)
    .then((res) => {
      nStore.replaceNutrient(res.data);
    })
    .then(() => {
      toast.success('Нутриент обновлен');
    })
    .catch(() => {
      toast.error('Не удалось обновить нутриент');
    });
};

const handleDelete = async (id: string) => {
  const ok = await confirm({
    title: 'Подтверждение',
    description: 'Вы действительно хотите удалить нутриент?',
    confirmText: 'Удалить'
  });
  if (!ok) return;

  deleteNutrient(id);
};

const deleteNutrient = (id: string) => {
  NutrientsService.deleteNutrient(id)
    .then(() => {
      toast.success('Нутриент удалён');
    })
    .then(() => {
      nStore.removeNutrient(id);
    })
    .catch(() => {
      toast.error('Нутриент не был удалён');
    });
};

const handleCancel = () => {
  modalStore.closeTopModal();
};
</script>

<template>
  <section>
    <h1 class="b-heading">Нутриенты</h1>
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
      :data="nStore.nutrients"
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
