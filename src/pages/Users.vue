<script setup lang="ts">
import type IUser from '@/types/User';
import { onBeforeMount } from 'vue';
import { Divider, Button } from 'primevue';
import DataTable from '@/components/DataTable.vue';
import { useStore } from '@/store/userStore';
import UserService from '@/services/Users';
import useModalStore from '@/composables/useModalStore';
import UserDialog from '@/components/dialogs/UserDialog.vue';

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
    field: 'preset',
    header: 'Пресет'
  }
];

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

const deleteHandler = (id: string) => {
  UserService.deleteUser(id).finally(() => {
    store.loadUsers();
  });
};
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
      @edit="editHandler"
      @delete="deleteHandler"
    >
    </DataTable>
  </section>
</template>
