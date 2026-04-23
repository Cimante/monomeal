<script setup lang="ts">
import useModalStore from '@/composables/useModalStore';
import BaseModal from '@/components/modals/BaseModal.vue';

const { topModal, closeTopModal } = useModalStore();
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div class="modal__overlay" v-if="topModal" @click="closeTopModal"></div>
    </Transition>
    <Transition name="scale">
      <BaseModal
        v-if="topModal"
        :key="topModal.id"
        :z-index="1000"
        :title="topModal.title"
        @close="closeTopModal"
      >
        <component :is="topModal.component" v-bind="topModal.props" />
      </BaseModal>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
.modal__overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: color-mix(in srgb, var(--p-overlay-modal-background), transparent 50%);
  backdrop-filter: blur(1px);
  z-index: 1000;
}
</style>
