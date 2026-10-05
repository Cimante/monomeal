<script setup lang="ts">
import { Button } from 'primevue';
const emit = defineEmits(['apply', 'cancel', 'restore']);
</script>

<template>
  <section class="Dialog-footer">
    <Button
      class="form-restore"
      severity="info"
      variant="text"
      rounded
      icon="mdi mdi-restore"
      title="Сбросить изменения"
      @click="emit('restore')"
    ></Button>
    <Button
      label="Отменить"
      class="p-button-secondary"
      severity="secondary"
      @click="emit('cancel')"
    ></Button>
    <Button
      label="Сохранить"
      class="p-button-success"
      severity="success"
      @click="emit('apply')"
    ></Button>
  </section>
</template>

<style lang="scss">
.Dialog-footer {
  display: flex;
  justify-content: center;
  gap: 1rem;

  .form-restore {
    margin-right: auto;
  }
}
</style>
