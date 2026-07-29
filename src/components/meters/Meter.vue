<script setup lang="ts">
import { computed } from 'vue';

interface IMeterProps {
  range: {
    min: number;
    max: number;
  };
  value: {
    min: number | null;
    max: number | null;
  };
}

const props = defineProps<IMeterProps>();

const minValueScale = computed(() => {
  if (!props.value.min) return 0;
  return Math.min(
    100,
    ((props.value.min - props.range.min) * 100) / props.range.max - props.range.min
  );
});

const maxValueScale = computed(() => {
  if (!props.value.max) return 0;
  return Math.min(
    100,
    ((props.value.max - props.range.min) * 100) / props.range.max - props.range.min
  );
});

const valueFormat = computed(() => {
  if (props.value.min && props.value.max) {
    return `${props.value.min.toFixed(0)} - ${props.value.max.toFixed(0)}`;
  } else if (props.value.min) {
    return `${props.value.min.toFixed(0)}`;
  } else if (props.value.max) {
    return `${props.value.max?.toFixed(0)}`;
  } else {
    return 'N/A';
  }
});

const percentScale = computed(() => {
  return {
    min: Math.max(0, Math.min(100, minValueScale.value)) + '%',
    max: Math.max(0, Math.min(100, maxValueScale.value)) + '%'
  };
});

// defineExpose({ scale });
</script>

<template>
  <section class="Meter">
    <div class="Meter__heading">
      <div class="Meter__title">
        <slot name="title"></slot>
      </div>
      <div class="Meter__value">{{ valueFormat }}</div>
    </div>
    <svg width="100%" height="4px" class="Meter__scale">
      <defs>
        <pattern id="dashed" patternUnits="userSpaceOnUse" width="10" height="10">
          <path
            d="M 0,10 l 10,-10 M -2.5,2.5 l 5,-5 M 7.5,12.5 l 5,-5"
            stroke-width="5"
            shape-rendering="auto"
            stroke="var(--p-button-contrast-background)"
            stroke-linecap="square"
          ></path>
        </pattern>
      </defs>

      <rect
        class="Meter__scale-max"
        :width="percentScale.max"
        height="100%"
        :x="percentScale.min"
        fill="url(#dashed)"
      />
      <rect
        class="Meter__scale-min"
        :width="percentScale.min"
        height="100%"
        fill="var(--p-button-contrast-background)"
      />
    </svg>
  </section>
</template>

<style lang="scss">
.Meter {
  font-variant-numeric: tabular-nums;

  .Meter__heading {
    display: flex;
    justify-content: space-between;
    align-items: end;
  }
  .Meter__scale {
    position: relative;
    width: 100%;
    background-color: color-mix(in srgb, var(--p-button-contrast-background), transparent 90%);

    &-min,
    &-max {
      position: absolute;
      top: 0;
    }
  }
}
</style>
