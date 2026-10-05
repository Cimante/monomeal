<script setup lang="ts">
import { ref } from 'vue';
import { IconField, InputIcon, InputText, IftaLabel } from 'primevue';
import { useDebounceFn } from '@vueuse/core';

const emit = defineEmits(['request']);

const query = ref('');

const update = useDebounceFn((event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('request', target.value);
}, 500);

const clear = () => {
  query.value = '';
};

defineExpose({ query, clear });
</script>

<template>
  <IftaLabel>
    <IconField>
      <InputIcon class="mdi mdi-magnify" />
      <InputText v-model="query" id="search" @input="update" fluid autocomplete="off" />
    </IconField>
    <label for="search">
      <slot name="title">Поиск</slot>
    </label>
  </IftaLabel>
</template>
