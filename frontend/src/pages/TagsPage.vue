<script setup lang="ts">
import { ref } from 'vue';
import type { TagCreate, Tag, TagSearchQuery } from '@/types/Tags';
import TagsService from '@/services/Tags';
import { useConfirm } from '@/composables/useConfirm';

import { useTagStore } from '@/store/tagStore';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import { columns } from '@/ext/dataColumns/tags';
import {
  Separator,
  Button,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  Label
} from '@/components/ui';
import Search from '@/components/app/SearchBar.vue';

import TagsDialog from '@/components/dialogs/TagsDialog.vue';
import useModalStore from '@/composables/useModalStore';

const store = useTagStore();
store.loadTags();
const { confirm } = useConfirm();

const modalStore = useModalStore();
const searchQuery = ref<TagSearchQuery>({
  allowedFor: 'all'
});

const selectOptions = [
  {
    label: 'Все',
    value: 'all'
  },
  {
    label: 'Нутриент',
    value: 'nutrient'
  },
  {
    label: 'Ингредиент',
    value: 'ingredient'
  },
  {
    label: 'Рецепт',
    value: 'recipe'
  },
  {
    label: 'Пользователь',
    value: 'user'
  }
];

const searchHandler = (query: string) => {
  if (query.length > 0) {
    searchQuery.value.name = query;
  } else {
    delete searchQuery.value.name;
  }
  TagsService.getTags(searchQuery.value).then((data) => (store.tags = data));
};

const addHandler = () => {
  modalStore.openModal({
    title: 'Добавить метку',
    component: TagsDialog,
    props: {
      onApply: (data: TagCreate) => {
        TagsService.createTag(data).then(() => {
          store.loadTags();
          modalStore.closeTopModal();
        });
      },
      onCancel: () => modalStore.closeTopModal()
    }
  });
};

const handleEdit = (tag: Tag) => {
  modalStore.openModal({
    title: 'Редактировать метку',
    component: TagsDialog,
    props: {
      init: tag,
      onApply: (data: Tag) => {
        const { _id, ...d } = data;
        TagsService.updateTag(tag._id, d).then(() => {
          store.loadTags();
          modalStore.closeTopModal();
        });
      },
      onCancel: () => modalStore.closeTopModal()
    }
  });
};

const handleDelete = async (id: Tag['_id']) => {
  const ok = await confirm({
    title: 'Подтверждение',
    description: 'Вы действительно хотите удалить метку?',
    confirmText: 'Удалить'
  });
  if (!ok) return;

  await TagsService.deleteTag(id).then(() => {
    store.loadTags();
  });
};
</script>

<template>
  <section class="Tags">
    <h1 class="b-heading">Метки</h1>
    <Separator class="my-5" />

    <div class="flex w-full gap-2 items-end mb-3">
      <Search @request="searchHandler" class="w-80">
        <template #title>Поиск по названию</template>
      </Search>

      <div class="flex flex-col gap-2 w-60">
        <Label for="allowedFor" class="pl-1">Среди доступных для:</Label>
        <Select
          id="allowedFor"
          v-model="searchQuery.allowedFor"
          @update:model-value="searchHandler(searchQuery.name || '')"
        >
          <SelectTrigger class="w-full overflow-hidden">
            <SelectValue class="truncate" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="type in selectOptions" :key="type.label" :value="type.value">
              {{ type.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button size="sm" class="flex gap-1 ml-auto" @click="addHandler">
        <i class="mdi mdi-plus-circle-outline"></i>
        <span>Добавить</span>
      </Button>
    </div>

    <DataTable
      :columns="columns"
      :data="store.tags"
      :get-row-id="(row) => row._id"
      :initial-sorting="[{ id: 'name', desc: false }]"
    >
      <template #actions="{ row }">
        <Button size="sm" aria-label="Изменить" @click="handleEdit(row)">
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
