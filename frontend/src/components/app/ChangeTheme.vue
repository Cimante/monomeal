<script setup lang="ts">
import { Button } from '@/components/ui/button';
import useTheme from '@/composables/useTheme';

const theme = useTheme();
</script>

<template>
  <Button class="ChangeTheme cursor-pointer" size="icon" variant="ghost" @click="theme.toggle">
    <i class="mdi mdi-theme-light-dark"></i>
  </Button>
</template>
