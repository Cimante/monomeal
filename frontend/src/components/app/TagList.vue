<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import type { Tag, TagSearchQuery, ShortTag } from '@/types/Tags';
import TagsService from '@/services/Tags';
import { Badge, Popover, PopoverTrigger, PopoverContent } from '@/components/ui';
import Search from '@/components/app/SearchBar.vue';

const props = withDefaults(
  defineProps<{
    allowedFor: Tag['allowedFor'];
  }>(),
  {
    allowedFor: 'all'
  }
);

const searchBarRef = useTemplateRef('searchBarRef');

const list = defineModel<ShortTag[]>();
const isDataLoaded = ref(false);
const popoverShow = ref(false);
const searchResults = ref<Tag[]>([]);

const searchHandler = (query: string) => {
  isDataLoaded.value = false;
  const searchQuery: TagSearchQuery = {
    allowedFor: props.allowedFor
  };
  if (query.length > 0) {
    searchQuery['name'] = query;
    TagsService.getTags(searchQuery)
      .then((data) => (searchResults.value = data))
      .then(() => {
        isDataLoaded.value = true;
        popoverShow.value = true;
      });
  } else {
    popoverShow.value = false;
  }
};

const applyHandler = (tag: Tag) => {
  list.value = [
    ...(list.value ?? []),
    {
      _id: tag._id,
      name: tag.name
    }
  ];

  searchBarRef.value?.clear();
  popoverShow.value = false;
  searchResults.value = [];
};

const deleteHandler = (id: Tag['_id']) => {
  if (!list.value) return;
  list.value = list.value.filter((t) => t._id !== id);
};
</script>

<template>
  <section class="TagList">
    <div class="flex gap-2"></div>

    <Popover :open="isDataLoaded && popoverShow">
      <PopoverTrigger as-child>
        <Search ref="searchBarRef" @request="searchHandler">
          <template #title>Метки</template>
        </Search>
      </PopoverTrigger>
      <PopoverContent v-if="isDataLoaded && popoverShow" class="p-2">
        <div class="flex flex-col gap-1">
          <div
            class="searchResult__item flex items-center p-1 gap-2 rounded-md hover:bg-accent/50 cursor-pointer"
            v-for="tag in searchResults"
            :key="tag._id"
            @click="applyHandler(tag)"
          >
            <i class="mdi mdi-plus-circle-outline"></i>
            <p class="text-sm">{{ tag.name }}</p>
          </div>
          <div
            v-if="searchResults.length === 0"
            class="searchResult__item flex items-start gap-1 rounded-md"
          >
            <span class="text-sm">Метки не найдены</span>
          </div>
        </div>
      </PopoverContent>
    </Popover>
    <div class="flex flex-wrap gap-2 mt-2">
      <Badge v-for="tag in list" :key="tag._id">
        <div class="flex items-center gap-1">
          <i class="mdi mdi-close" @click="deleteHandler(tag._id)"></i>
          <span class="text-xs">{{ tag.name }}</span>
        </div>
      </Badge>
    </div>
  </section>
</template>
