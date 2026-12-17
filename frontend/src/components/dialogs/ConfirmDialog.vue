<script setup lang="ts">
import { confirmState as s, settle } from '@/composables/useConfirm';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';

function onOpenChange(open: boolean) {
  if (!open) settle(false);
}
</script>

<template>
  <Transition name="fade">
    <div class="modal__overlay" v-if="s.open"></div>
  </Transition>
  <AlertDialog :open="s.open" @update:open="onOpenChange">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>{{ s.title }}</AlertDialogTitle>
        <AlertDialogDescription v-if="s.description">
          {{ s.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>{{ s.cancelText }}</AlertDialogCancel>
        <Button
          :variant="s.variant === 'destructive' ? 'destructive' : 'default'"
          @click="settle(true)"
        >
          {{ s.confirmText }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
