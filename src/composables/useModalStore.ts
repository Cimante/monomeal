import { reactive, computed, readonly, toRefs } from 'vue';
import type { Component } from 'vue';

export interface Modal {
  id: number;
  component: Component;
  props?: Record<string, unknown>;
  title?: string;
  width?: number;
}

type TOpenModal = Omit<Modal, 'id'>;

const state = reactive<{
  modals: Modal[];
}>({
  modals: []
});

let id = 0;
const topModal = computed(() =>
  state.modals.length > 0 ? state.modals[state.modals.length - 1] : null
);

export default function useModalStore() {
  const { modals } = toRefs(state);

  function openModal({ component, props, title, width }: TOpenModal) {
    modals.value.push({ id: ++id, component, props, title, width });
  }

  function closeTopModal() {
    if (state.modals.length > 0) {
      modals.value.pop();
    }
  }

  return {
    topModal: readonly(topModal),
    openModal,
    closeTopModal
  };
}
