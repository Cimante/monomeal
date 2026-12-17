<script setup lang="ts">
import { Button, Separator } from '@/components/ui';
const emit = defineEmits(['apply', 'cancel', 'restore']);
const props = defineProps<{
  disabledApply?: boolean;
}>();
</script>

<template>
  <div class="flex flex-col gap-2">
    <Separator />
    <div class="flex gap-2">
      <Button
        class="form-restore rounded-full mr-auto"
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
    </div>
  </div>
</template>
