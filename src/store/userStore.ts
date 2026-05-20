import type IUser from '@/types/User';
import type { TLoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import UserService from '@/services/Users';

export const useStore = defineStore('users', () => {
  const users = shallowRef<IUser[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadUsers = async ({ onSuccess, onError }: TLoadingCallbacks<IUser> = {}) => {
    loadingState.value = true;
    await UserService.getUsers()
      .then((res) => {
        users.value = res.data;
        onSuccess?.(users.value);
      })
      .catch((err) => {
        onError?.(err);
      })
      .finally(() => (loadingState.value = false));
  };

  const replaceUser = (updatedRecipe: IUser) => {
    if (!users.value) return;
    users.value = users.value.map((r) => {
      if (r._id === updatedRecipe._id) {
        return updatedRecipe;
      }
      return r;
    });
  };

  const removeUser = (id: string) => {
    users.value = users.value.filter((n) => n._id !== id);
  };

  return { users, loadingState, loadUsers, replaceUser, removeUser };
});
