<script setup lang="ts">
import { shallowRef, onMounted } from 'vue';
import { Separator } from '@/components/ui';
import { useConfirm } from 'primevue';
import { toast } from 'vue-sonner';

import type { Nutrient } from '@/types/Nutrient';

import { useStore } from '@/store/nutrientStore';
import { useStore as userStore } from '@/store/userStore';
import NutrientsService from '@/services/Nutrients';
import useModalStore from '@/composables/useModalStore';
import NutrientDialog from '@/components/dialogs/NutrientDialog.vue';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import { columns } from '@/components/app/Nutrients/columns';
import Search from '@/components/app/SearchBar.vue';

// import { nutrientTypeDict } from '@/ext/dicts';

const store = useStore();
const uStore = userStore();
const modalStore = useModalStore();
const confirm = useConfirm();

const typeFilter = shallowRef(null);

const loadNutrients = () => {
  store.loadNutrients({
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
  promise.then((res) => (store.nutrients = res.data));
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

  const res = store.getNutrientById(id);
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
      store.replaceNutrient(res.data);
    })
    .then(() => {
      toast.success('Нутриент обновлен');
    })
    .catch(() => {
      toast.error('Не удалось обновить нутриент');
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
      toast.success('Нутриент удалён');
    })
    .then(() => {
      store.removeNutrient(id);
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
      :data="store.nutrients"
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
