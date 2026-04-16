<script setup lang="ts">
import { ref, watch, useTemplateRef } from 'vue';

const collapsed = ref(false);
const contentRef = useTemplateRef('contentRef');

watch(collapsed, (state) => {
  if (!contentRef.value) return;
  contentRef.value.style.maxHeight = state ? `${contentRef.value.scrollHeight}px` : '0px';
});
</script>

<template>
  <div class="Collapse" :class="{ collapsed }" @click="collapsed = !collapsed">
    <div class="Collapse__header">
      <slot name="title"></slot>
      <slot name="icon"></slot>
    </div>
    <div ref="contentRef" class="Collapse__content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<style lang="scss">
.Collapse {
  padding: 1rem;
  border-radius: var(--p-border-radius-sm);
  background-color: currentBackgroundColor;
  cursor: pointer;
  color: currentColor;

  .Collapse__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .Collapse__container {
    overflow: hidden;
  }

  .Collapse__content {
    max-height: 0;
    overflow: hidden;
    transition:
      max-height 0.4s,
      opacity 0.4s ease-in-out;
    opacity: 0;
  }

  &.collapsed {
    .Collapse__content {
      opacity: 1;
    }
  }
}
</style>
