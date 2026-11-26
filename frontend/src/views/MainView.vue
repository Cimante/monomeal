<script setup lang="ts">
import { Toast, ConfirmDialog } from 'primevue';

import MiddlePage from '@/components/app/layout/MiddlePage.vue';
import ModalController from '@/components/modals/ModalController.vue';
import Menubar from '@/components/app/layout/MenuBar.vue';
</script>

<template>
  <Toast position="top-center" />
  <ConfirmDialog />
  <ModalController />
  <main class="App">
    <Menubar />
    <RouterView v-slot="{ Component }">
      <MiddlePage :max="1200">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </MiddlePage>
    </RouterView>
  </main>
</template>
