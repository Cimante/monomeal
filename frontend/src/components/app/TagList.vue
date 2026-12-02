<script setup lang="ts">
import { ref } from 'vue';
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText
} from '@/components/ui';

const props = defineProps({
  init: {
    type: Array<string>,
    default: () => []
  }
});

const emit = defineEmits(['input-change', 'list-change']);

const list = ref<string[]>([...props.init]);
const changeHandler = () => {
  if (list.value.length > 0) emit('list-change', list.value);
};
</script>

<template>
  <section class="TagList">
    <TagsInput v-model="list">
      <TagsInputInput placeholder="Метки" />
      <TagsInputItem
        v-for="item in list"
        :key="item"
        :value="item"
        @update:model-value="changeHandler"
      >
        <TagsInputItemText />
        <TagsInputItemDelete />
      </TagsInputItem>
    </TagsInput>
  </section>
</template>
