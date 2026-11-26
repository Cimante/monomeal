<script setup lang="ts">
import { ref } from 'vue';
import { IconField, InputIcon, InputText, IftaLabel } from 'primevue';
import { Input, Label } from '@/components/ui';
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
  <section class="SearchBar">
    <Label for="searchbar" class="mb-2">
      <slot name="title">Поиск</slot>
    </Label>
    <Input id="searchbar" v-model="query" fluid autocomplete="off" @input="update" />
  </section>
</template>
