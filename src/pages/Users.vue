<script setup lang="ts">
import type IUser from '@/types/User';
import { onBeforeMount } from 'vue';
import { Divider, Button } from 'primevue';
import DataTable from '@/components/DataTable.vue';
import { useStore } from '@/store/userStore';
import UserService from '@/services/Users';
import useModalStore from '@/composables/useModalStore';
import UserDialog from '@/components/dialogs/UserDialog.vue';
import { useLocalStorage } from '@vueuse/core';

const store = useStore();
const modalStore = useModalStore();
const columns = [
  {
    field: 'name',
    header: 'Имя'
  },
  {
    field: 'weight',
    header: 'Вес'
  },
  {
    field: 'target',
    header: 'Цель'
  },
  {
    field: 'userSettings.preset',
    header: 'Пресет'
  }
];

const currentUser = useLocalStorage<IUser | null>('currentUser', null, {
  mergeDefaults: true,
  serializer: {
    read: (data: string): IUser | null => JSON.parse(data),
    write: (data: IUser | null) => JSON.stringify(data)
  }
});

onBeforeMount(() => {
  store.loadUsers();
});

const addHandler = () => {
  modalStore.openModal({
    title: 'Добавить пользователя',
    component: UserDialog,
    props: {
      onApply: (data: IUser) => {
        UserService.createUser(data).then(() => {
          store.loadUsers();
          modalStore.closeTopModal();
        });
      },
      onCancel: () => modalStore.closeTopModal()
    }
  });
};

const editHandler = (data: IUser) => {
  modalStore.openModal({
    title: 'Редактировать пользователя',
    component: UserDialog,
    props: {
      init: data,
      onApply: (data: IUser) => {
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

const deleteHandler = (data: IUser) => {
  UserService.deleteUser(data._id).finally(() => {
    store.loadUsers();
  });
};

const loadUser = (data: IUser) => (currentUser.value = data);
const unloadUser = () => (currentUser.value = null);
</script>

<template>
  <section>
    <h1 class="b-heading">Пользователи</h1>
    <Divider />
    <DataTable
      :data="store.users"
      :columns="columns"
      :loading="store.loadingState"
      @add="addHandler"
    >
      <template #controls="slotProps">
        <Button
          v-if="currentUser && slotProps.data._id === currentUser._id"
          size="small"
          icon="mdi mdi-eject"
          severity="help"
          @click="unloadUser"
        ></Button>
        <Button
          v-else
          size="small"
          icon="mdi mdi-download-multiple"
          @click="loadUser(slotProps.data)"
        ></Button>
        <Button
          size="small"
          label="Изменить"
          severity="warn"
          icon="mdi mdi-text-box-edit-outline"
          @click="editHandler(slotProps.data)"
        ></Button>
        <Button
          size="small"
          label="Удалить"
          severity="danger"
          icon="mdi mdi-close"
          @click="deleteHandler(slotProps.data)"
        ></Button>
      </template>
    </DataTable>

    <pre>{{ currentUser }}</pre>
  </section>
</template>
