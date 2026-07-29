<script setup lang="ts">
import { Button } from 'primevue';

const props = withDefaults(
  defineProps<{
    title?: string;
    width?: number;
  }>(),
  {
    width: 600
  }
);

const emit = defineEmits(['close']);
</script>

<template>
  <div class="modal__container">
    <div class="modal" :style="{ width: `min(95vw, ${props.width}px)` }">
      <div class="modal__header">
        <span class="modal__title">{{ props.title }}</span>
        <Button
          class="modal__close"
          severity="secondary"
          text
          rounded
          icon="mdi mdi-close"
          @click="emit('close')"
        ></Button>
      </div>
      <div class="modal__body">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import '@/assets/styles/mixins';

.modal__container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
}

.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 1rem;
  padding: clamp(0.5rem, 2.5vw, 1rem) 0.5rem;
  background-color: var(--p-overlay-modal-background);
  border-radius: var(--p-border-radius-md);
  border: 1px solid var(--p-overlay-modal-border-color);
  box-shadow: 0 0 1rem rgba(12, 12, 16, 0.1);
  max-height: 95vh;
  pointer-events: all;

  .modal__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding-left: 0.5rem;
    gap: 1rem;
  }

  .modal__title {
    line-height: 1;
    font-weight: 500;
    @include adaptiveFont(22, 16);
    text-wrap: pretty;
  }

  .modal__body {
    width: 100%;
    min-height: 0;
    overflow-y: auto;
  }

  .modal__close {
    flex-shrink: 0;
  }

  .modal__footer {
    width: 100%;
    display: flex;
    justify-content: center;
    gap: 1rem;

    .form-restore {
      margin-right: auto;
    }
  }
}

html.dark {
  .modal {
    box-shadow: 0 0 1rem rgba(12, 12, 16, 0.5);
  }
}

body:has(.modal__container),
body:has(.modal__overlay) {
  overflow: hidden;
}
</style>
