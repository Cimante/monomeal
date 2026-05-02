<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  sodium: {
    type: Number,
    required: true
  },
  potassium: {
    type: Number,
    required: true
  }
});

/**
 * ratio < 1 -> bad
 * ratio > 1 && ratio < 2 -> moderate
 * ratio > 2 -> good
 */
const ratio = computed(() => props.potassium / props.sodium);

const num = new Intl.NumberFormat('ru-RU', {
  style: 'decimal',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2
});
</script>

<template>
  <section>
    <span class="b-text--secondary">Натриево-калиевый баланс:</span>
    <span v-if="props.sodium > 0 && props.potassium > 0">&nbsp;1:{{ num.format(ratio || 0) }}</span>
    <span v-else>&nbsp;N/A</span>
    <div
      class="ratio-meter"
      :class="{
        good: ratio > 2,
        moderate: ratio > 1 && ratio < 2,
        danger: ratio < 1
      }"
      :style="{ '--width': Math.max(0, Math.min(100, ratio * 50)) + '%' }"
    ></div>
  </section>
</template>

<style lang="scss">
.ratio-meter {
  width: 100%;
  display: flex;
  position: relative;
  height: 2px;
  background: var(--p-button-secondary-background);
  border-radius: var(--p-border-radius-sm);

  &.good::after {
    background-color: var(--p-button-success-background);
  }

  &.moderate::after {
    background-color: var(--p-button-warn-background);
  }

  &.danger::after {
    background-color: var(--p-button-danger-background);
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: var(--width);
    border-radius: var(--p-border-radius-sm);
  }
}
</style>
