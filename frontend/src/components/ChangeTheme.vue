<script setup lang="ts">
import { Button } from 'primevue';
import useTheme from '@/composables/useTheme';

const theme = useTheme();
</script>

<template>
  <Button severity="secondary" icon="mdi mdi-theme-light-dark" @click="theme.toggle"></Button>
</template>
