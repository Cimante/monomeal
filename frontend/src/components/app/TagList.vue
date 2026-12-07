<script setup lang="ts">
import { ref } from 'vue';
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

const list = defineModel<ShortTag[]>();
const isDataLoaded = ref(false);
const popoverShow = ref(false);
const searchResults = ref<Tag[]>([]);

const searchHandler = (query: string) => {
  const searchQuery: TagSearchQuery = {
    allowedFor: props.allowedFor
  };
  if (query.length > 0) {
    searchQuery['name'] = query;
  }
  TagsService.getTags(searchQuery).then((data) => (searchResults.value = data));
};

const applyHandler = (tag: Tag) => {
  if (!list.value) return;
  list.value.push({
    _id: tag._id,
    name: tag.name
  });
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
        <Search ref="searchBar" @request="searchHandler">
          <template #title>Метки</template>
        </Search>
      </PopoverTrigger>
      <PopoverContent v-if="isDataLoaded && popoverShow" class="p-2">
        <div class="searchResult__list">
          <div
            class="searchResult__item flex items-center gap-1 rounded-md"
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
    <div class="flex flex-wrap gap-2">
      <Badge v-for="tag in list" :key="tag._id">
        <div class="flex items-center gap-1">
          <i class="mdi mdi-close" @click="deleteHandler(tag._id)"></i>
          <span class="text-sm">{{ tag.name }}</span>
        </div>
      </Badge>
    </div>
  </section>
</template>
