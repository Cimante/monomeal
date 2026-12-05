<script lang="ts" setup>
import type { ToasterProps } from 'vue-sonner';
import { cn } from 'cn';
import { Toaster as Sonner } from 'vue-sonner';

const props = defineProps<ToasterProps>();
</script>

<template>
  <Sonner
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'var(--popover)',
      '--normal-text': 'var(--popover-foreground)',
      '--normal-border': 'var(--border)',
      '--border-radius': 'var(--radius)'
    }"
    v-bind="props"
  >
    <template #success-icon>
      <i class="mdi mdi-check-circle-outline text-xl"></i>
    </template>
    <template #info-icon>
      <i class="mdi mdi-information-outline text-xl"></i>
    </template>
    <template #warning-icon>
      <i class="mdi mdi-alert-circle-outline text-xl"></i>
    </template>
    <template #error-icon>
      <i class="mdi mdi-alert-octagon-outline text-xl"></i>
    </template>
    <template #loading-icon>
      <div>
        <i class="mdi mdi-dots-circle animate-spin text-xl"></i>
      </div>
    </template>
    <template #close-icon>
      <i class="mdi mdi-close-circle-outline text-xl"></i>
    </template>
  </Sonner>
</template>
