import { reactive, computed, readonly } from 'vue';
import type { Component } from 'vue';

export interface Modal {
  id: number;
  component: Component;
  props?: Record<string, unknown>;
  title?: string;
}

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
  // const { modals } = toRefs(state);

  function openModal(component: Component, props: Modal['props'] = {}, title?: string) {
    state.modals.push({ id: ++id, component, props, title });
  }

  function closeTopModal() {
    if (state.modals.length > 0) {
      state.modals.pop();
    }
  }

  return {
    // modals: readonly(modals),
    topModal: readonly(topModal),
    openModal,
    closeTopModal
  };
}
