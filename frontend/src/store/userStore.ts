import type { User } from '@/types/User';
import type { LoadingCallbacks } from '@/types/Callbacks';

import { defineStore } from 'pinia';
import { shallowRef } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import UserService from '@/services/Users';

export const useUserStore = defineStore('users', () => {
  const users = shallowRef<User[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const currentUser = useLocalStorage<User | null>('currentUser', null, {
    mergeDefaults: true,
    serializer: {
      read: (data: string): User | null => JSON.parse(data),
      write: (data: User | null) => JSON.stringify(data)
    }
  });

  const loadUsers = async ({ onSuccess, onError }: LoadingCallbacks<User> = {}) => {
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

  const replaceUser = (updatedUser: User) => {
    if (!users.value) return;

    UserService.updateUser(updatedUser._id, updatedUser).then(() => {
      users.value = users.value.map((r) => {
        if (r._id === updatedUser._id) {
          return updatedUser;
        }
        return r;
      });
    });
  };

  const removeUser = (id: string) => {
    UserService.deleteUser(id).then(() => {
      users.value = users.value.filter((n) => n._id !== id);
    });
  };

  const loadUser = (data: User) => {
    currentUser.value = data;
  };

  const unloadUser = () => (currentUser.value = null);

  return {
    users,
    currentUser,
    loadingState,
    loadUsers,
    loadUser,
    replaceUser,
    removeUser,
    unloadUser
  };
});
