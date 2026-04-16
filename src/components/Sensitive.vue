<script setup lang="ts">
import { ref } from 'vue';
const sensitive = ref(true);
const toggle = () => {
  sensitive.value = !sensitive.value;
};
</script>

<template>
  <span class="sensitive-text" :class="{ sensitive }" @click="toggle">
    <slot></slot>
  </span>
</template>

<style scoped lang="scss">
.sensitive-text {
  user-select: none;
  outline: none;
}
</style>
