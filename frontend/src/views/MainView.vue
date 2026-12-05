<script setup lang="ts">
import ConfirmDialog from '@/components/dialogs/ConfirmDialog.vue';

import MiddlePage from '@/components/app/layout/MiddlePage.vue';
import ModalController from '@/components/modals/ModalController.vue';
import Menubar from '@/components/app/layout/MenuBar.vue';

import 'vue-sonner/style.css';
import { Toaster } from '@/components/ui/sonner';
</script>

<template>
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
  <Toaster position="top-center" />
  <ConfirmDialog />
  <ModalController />
</template>
