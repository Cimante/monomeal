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
    <div class="ratio-meter">
      <div
        class="meter-indicator"
        :class="{
          good: ratio > 2,
          moderate: ratio > 1 && ratio < 2,
          danger: ratio < 1
        }"
        :style="{ width: Math.max(0, Math.min(100, ratio * 50)) + '%' }"
      ></div>
    </div>
  </section>
</template>

<style lang="scss">
.ratio-meter {
  width: 100%;
  display: flex;
  position: relative;
  height: 0.25rem;
  background: var(--p-button-secondary-background);
  border-radius: var(--p-border-radius-sm);

  .meter-indicator {
    border-radius: var(--p-border-radius-sm);
    position: absolute;
    height: 100%;

    &.good {
      background-color: var(--p-button-success-background);
    }

    &.moderate {
      background-color: var(--p-button-warn-background);
    }

    &.danger {
      background-color: var(--p-button-danger-background);
    }
  }
}
</style>
