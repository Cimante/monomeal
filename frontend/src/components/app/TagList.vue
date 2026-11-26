<script setup lang="ts">
import { ref } from 'vue';
import { Chip } from 'primevue';
import { Button, Input, Label } from '@/components/ui';

const props = defineProps({
  init: {
    type: Array<string>,
    default: () => []
  }
});

const emit = defineEmits(['input-change', 'list-change']);

const list = ref<string[]>([...props.init]);
const tag = ref<string>('');

const addTag = () => {
  if (tag.value) {
    list.value.push(tag.value);
    tag.value = '';
    emit('list-change', list.value);
  }
};

const removeTag = (item: string) => {
  list.value = list.value.filter((i) => i !== item);
  emit('list-change', list.value);
};

const changeHandler = () => {
  if (tag.value.length > 0) emit('input-change', tag.value);
};
</script>

<template>
  <section class="TagList">
    <div class="flex w-full items-end space-x-2">
      <div class="w-full">
        <Label for="input-tag" class="mb-2">
          <slot name="title"></slot>
        </Label>
        <Input
          id="input-tag"
          v-model="tag"
          @keydown.enter="addTag"
          @update:model-value="changeHandler"
        />
      </div>
      <Button variant="secondary" @click="addTag">
        <i class="mdi mdi-plus-circle-outline"></i>
      </Button>
    </div>
    <div class="TagList__container">
      <Chip
        v-for="(item, idx) in list"
        :key="`${item}-${idx}`"
        removable
        :label="item"
        @remove="removeTag(item)"
      >
        <template #removeicon="{ removeCallback }">
          <i class="mdi mdi-close-circle-outline remove-btn" @click="removeCallback" />
        </template>
      </Chip>
    </div>
  </section>
</template>

<style lang="scss">
.TagList {
  display: flex;
  flex-direction: column;

  .TagList__container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  .remove-btn {
    cursor: pointer;
  }
}
</style>
