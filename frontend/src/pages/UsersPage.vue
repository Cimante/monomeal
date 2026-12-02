<script setup lang="ts">
import type { CreateUser, User } from '@/types/User';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import DataTable from '@/components/app/DataTable/DataTable.vue';
import { useStore } from '@/store/userStore';
import UserService from '@/services/Users';
import useModalStore from '@/composables/useModalStore';
import UserDialog from '@/components/dialogs/UserDialog.vue';

import { columns } from '@/components/app/Users/columns';
import Search from '@/components/app/SearchBar.vue';

const store = useStore();
store.loadUsers();

const modalStore = useModalStore();

const searchHandler = (query: string) => {
  const promise = query.length === 0 ? UserService.getUsers() : UserService.getUsersByName(query);
  promise.then((res) => (store.users = res.data));
};

const addHandler = () => {
  modalStore.openModal({
    title: 'Добавить пользователя',
    component: UserDialog,
    props: {
      onApply: (data: CreateUser) => {
        UserService.createUser(data).then(() => {
          store.loadUsers();
          modalStore.closeTopModal();
        });
      },
      onCancel: () => modalStore.closeTopModal()
    }
  });
};

const editHandler = (data: User) => {
  modalStore.openModal({
    title: 'Редактировать пользователя',
    component: UserDialog,
    props: {
      init: data,
      onApply: (data: User) => {
        const { _id, ...rest } = data;
        UserService.updateUser(_id, rest).then(() => {
          store.loadUsers();
          modalStore.closeTopModal();
        });
      },
      onCancel: () => modalStore.closeTopModal()
    }
  });
};

const deleteHandler = (data: User) => {
  UserService.deleteUser(data._id).finally(() => {
    store.loadUsers();
  });
};
</script>

<template>
  <section>
    <h1 class="b-heading">Пользователи</h1>
    <Separator class="my-5" />

    <div class="flex w-full gap-2 justify-between items-end mb-3">
      <Search @request="searchHandler" class="w-80">
        <template #title>Поиск по имени</template>
      </Search>

      <Button size="sm" class="flex gap-1" @click="addHandler">
        <i class="mdi mdi-plus-circle-outline"></i>
        <span>Добавить</span>
      </Button>
    </div>

    <DataTable
      :columns="columns"
      :data="store.users"
      :get-row-id="(row) => row._id"
      :initial-sorting="[{ id: 'name', desc: false }]"
    >
      <template #actions="{ row }">
        <Button
          v-if="store.currentUser && row._id === store.currentUser._id"
          size="sm"
          @click="store.unloadUser"
        >
          <span><i class="mdi mdi-eject"></i>&nbsp;Выгрузить</span>
        </Button>
        <Button v-else size="sm" @click="store.loadUser(row)">
          <span><i class="mdi mdi-download-multiple"></i>&nbsp;Загрузить</span>
        </Button>
        <Button size="sm" aria-label="Изменить" @click="editHandler(row)">
          <i class="mdi mdi-text-box-edit-outline"></i>
          <span>Изменить</span>
        </Button>
        <Button size="sm" aria-label="Удалить" @click="deleteHandler(row)">
          <i class="mdi mdi-close"></i>
          <span>Удалить</span>
        </Button>
      </template>
    </DataTable>
  </section>
</template>
