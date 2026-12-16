<script setup lang="ts">
import type { Nutrient } from '@/types/Nutrient';
import { onMounted, computed, shallowRef } from 'vue';
import { toast } from 'vue-sonner';
import { useNutrientStore } from '@/store/nutrientStore';
import NutrientsService from '@/services/Nutrients';
import { useConfirm } from '@/composables/useConfirm';
import useModalStore from '@/composables/useModalStore';
import { nutrientTypeDict } from '@/ext/dicts';
import { columns } from '@/ext/dataColumns/nutrients';
import {
  Separator,
  Button,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Label
} from '@/components/ui';
import NutrientDialog from '@/components/dialogs/NutrientDialog.vue';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import Search from '@/components/app/SearchBar.vue';

const nStore = useNutrientStore();
const modalStore = useModalStore();
const { confirm } = useConfirm();

const selectNutrientType = shallowRef<Nutrient['type'] | null>();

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

const handleAdd = () => {
  modalStore.openModal({
    title: 'Добавление нутриента',
    component: NutrientDialog,
    width: 1200,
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
    toast.error(`Нутриент ${id} не найден`);
  }
  openEditModal(res);
};

const openEditModal = (payload: Nutrient) => {
  modalStore.openModal({
    title: 'Редактирование нутриента',
    component: NutrientDialog,
    width: 1024,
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

const nutrientsFiltered = computed(() => {
  if (!selectNutrientType.value) return nStore.nutrients;
  return nStore.nutrients.filter((n) => n.type === selectNutrientType.value);
});

onMounted(() => {
  loadNutrients();
});
</script>

<template>
  <section>
    <h1 class="b-heading">Нутриенты</h1>
    <Separator class="my-5" />

    <div class="flex w-full gap-2 items-end mb-3">
      <Search @request="searchHandler" class="w-80">
        <template #title>Поиск по названию</template>
      </Search>

      <div class="flex gap-0.5 flex-col w-60">
        <Label for="type" class="mb-1">Тип</Label>
        <Select id="type" v-model="selectNutrientType">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Выбрать тип" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="[key, name] in Object.entries(nutrientTypeDict)"
              :key="key"
              :value="key"
            >
              {{ name }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button size="sm" class="flex gap-1 ml-auto" @click="handleAdd">
        <i class="mdi mdi-plus-circle-outline"></i>
        <span>Добавить</span>
      </Button>
    </div>

    <DataTable
      :columns="columns"
      :data="nutrientsFiltered"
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
