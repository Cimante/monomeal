<script setup lang="ts">
import { ref } from 'vue';
import { Chip, InputText, InputGroup, Button, IftaLabel } from 'primevue';

const props = defineProps({
  init: {
    type: Array<string>,
    default: () => []
  }
});

const emit = defineEmits(['input-change', 'list-change']);

const list = ref<string[]>([...props.init]);
const tag = ref<string>('');

const inputHandler = () => {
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
    <InputGroup>
      <IftaLabel>
        <InputText
          id="input"
          v-model="tag"
          @keydown.enter="inputHandler"
          @update:model-value="changeHandler"
        />
        <label for="input">
          <slot name="title"></slot>
        </label>
      </IftaLabel>
      <Button severity="secondary" icon="mdi mdi-plus-circle-outline"></Button>
    </InputGroup>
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
