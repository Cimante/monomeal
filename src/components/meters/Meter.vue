<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  value: {
    type: Number,
    default: 0
  }
});

// Конвертируем диапазон значений в диапазон от 0 до 100
const scale = computed(() => {
  if (props.max < props.min) {
    throw new Error('Неверный диапазон значений');
  }
  const value = ((props.value - props.min) * 100) / props.max - props.min;
  return Math.max(0, Math.min(100, value));
});
</script>

<template>
  <section class="Meter">
    <div class="Meter__heading">
      <div class="Meter__title">
        <slot name="title"></slot>
      </div>
      <div class="Meter__value">{{ (scale || 0).toFixed(0) }}%</div>
    </div>
    <div class="Meter__scale" :style="{ '--value': scale + '%' }"></div>
  </section>
</template>

<style lang="scss">
.Meter {
  .Meter__heading {
    display: flex;
    justify-content: space-between;
  }
  .Meter__scale {
    position: relative;
    width: 100%;
    height: 2px;
    background: var(--p-button-secondary-background);
    border-radius: var(--p-border-radius-sm);

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      width: var(--value);
      transition: width 0.6s ease;
      border-radius: var(--p-border-radius-sm);
      background-color: color-mix(in srgb, var(--p-button-info-background), transparent 40%);
    }
  }
}
</style>
