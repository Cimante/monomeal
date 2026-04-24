<script setup lang="ts">
import { IconField, InputIcon, InputText, IftaLabel } from 'primevue';
import { useDebounceFn } from '@vueuse/core';

const emit = defineEmits(['request']);

const update = useDebounceFn((event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('request', target.value);
}, 500);
</script>

<template>
  <IftaLabel>
    <IconField>
      <InputIcon class="mdi mdi-magnify" />
      <InputText id="search" @input="update" />
    </IconField>
    <label for="search">
      <slot name="title">Поиск</slot>
    </label>
  </IftaLabel>
</template>
