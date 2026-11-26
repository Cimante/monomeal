<script setup lang="ts">
import type { ICreateUser, IUser } from '@/types/User';
import { onBeforeMount } from 'vue';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import DataTable from '@/components/app/DataTable.vue';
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
    field: 'userSettings.preset',
    header: 'Пресет'
  },
  {
    field: 'userSettings.calories',
    header: 'Лимит калорий'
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
      onApply: (data: ICreateUser) => {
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
</script>

<template>
  <section>
    <h1 class="b-heading">Пользователи</h1>
    <Separator />
    <DataTable
      :data="store.users"
      :columns="columns"
      :loading="store.loadingState"
      @add="addHandler"
    >
      <template #controls="slotProps">
        <Button
          v-if="store.currentUser && slotProps.data._id === store.currentUser._id"
          size="sm"
          @click="store.unloadUser"
        >
          <span><i class="mdi mdi-eject"></i>&nbsp;Выгрузить</span>
        </Button>
        <Button v-else size="sm" @click="store.loadUser(slotProps.data)">
          <span><i class="mdi mdi-download-multiple"></i>&nbsp;Загрузить</span>
        </Button>
        <Button size="sm" @click="editHandler(slotProps.data)">
          <span><i class="mdi mdi-text-box-edit-outline"></i>&nbsp;Изменить</span>
        </Button>
        <Button size="sm" @click="deleteHandler(slotProps.data)">
          <span><i class="mdi mdi-close"></i>&nbsp;Удалить</span>
        </Button>
      </template>
    </DataTable>
  </section>
</template>
