<script setup lang="ts">
import { Button } from '@/components/ui/button';
const emit = defineEmits(['apply', 'cancel', 'restore']);
const props = defineProps<{
  disabledApply?: boolean;
}>();
</script>

<template>
  <section class="Dialog-footer">
    <Button
      class="form-restore rounded-full"
      variant="ghost"
      size="icon"
      title="Сбросить изменения"
      @click="emit('restore')"
    >
      <i class="mdi mdi-restore"></i>
    </Button>
    <Button variant="secondary" @click="emit('cancel')">
      <span>Отменить</span>
    </Button>
    <Button @click="emit('apply')" :disabled="props.disabledApply">
      <span>Сохранить</span>
    </Button>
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
