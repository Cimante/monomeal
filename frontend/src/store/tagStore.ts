import type { Tag } from '@/types/Tags';
import TagsService from '@/services/Tags';

import type { LoadingCallbacks } from '@/types/Callbacks';
import { defineStore } from 'pinia';
import { shallowRef } from 'vue';

export const useTagStore = defineStore('tags', () => {
  const tags = shallowRef<Tag[]>([]);
  const loadingState = shallowRef<boolean>(false);

  const loadTags = async ({ onSuccess, onError }: LoadingCallbacks<Tag> = {}) => {
    loadingState.value = true;
    await TagsService.getTags()
      .then((data) => {
        tags.value = data;
        onSuccess?.(tags.value);
      })
      .catch((err) => {
        onError?.(err);
      })
      .finally(() => (loadingState.value = false));
  };

  return {
    tags,
    loadTags
  };
});
