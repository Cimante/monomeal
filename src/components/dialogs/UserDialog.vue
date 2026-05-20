<script setup lang="ts">
import type IUser from '@/types/User';
import { reactive } from 'vue';

const props = withDefaults(
  defineProps<{
    init?: IUser;
  }>(),
  {}
);

const emit = defineEmits(['cancel', 'apply']);

const state = reactive(Object.assign({}, props.init));
</script>

<template>
  <pre>{{ state }}</pre>
</template>
