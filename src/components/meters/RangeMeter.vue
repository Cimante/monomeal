<script setup lang="ts">
import { computed } from 'vue';

interface IMeterProps {
  range: {
    min: number | null;
    max: number | null;
  };
  value: {
    min: number | null;
    max: number | null;
  };
  precision?: number;
}

const props = withDefaults(defineProps<IMeterProps>(), {
  precision: 1
});

const minValueScale = computed(() => {
  if (!props.value.min) return 0;
  return Math.min(
    100,
    ((props.value.min - (props.range.min || 0)) * 100) / (props.range.max || 100) -
      (props.range.min || 0)
  );
});

const maxValueScale = computed(() => {
  if (!props.value.max) return 0;
  return Math.min(
    100,
    ((props.value.max - (props.range.min || 0)) * 100) / (props.range.max || 100) -
      (props.range.min || 0)
  );
});

const valueFormat = computed(() => {
  if (props.value.min && props.value.max) {
    if (props.value.min === props.value.max) {
      return props.value.min.toFixed(props.precision);
    }
    return `${props.value.min.toFixed(props.precision)} - ${props.value.max.toFixed(props.precision)}`;
  } else if (props.value.min) {
    return `${props.value.min.toFixed(props.precision)}`;
  } else if (props.value.max) {
    return `${props.value.max.toFixed(props.precision)}`;
  } else {
    return 'N/A';
  }
});

const percentScale = computed(() => {
  const min = Math.max(0, Math.min(100, minValueScale.value));
  const max = Math.max(0, Math.min(100, maxValueScale.value));

  return {
    min,
    max: Math.max(0, max - min)
  };
});

const getPath = (s: number) => {
  const s2 = s / 2;
  const s4 = s / 4;
  return `M 0,${s} l ${s},-${s} M -${s4},${s4} l ${s2},-${s2} M ${s / 1.333},${s * 1.25} l ${s2},-${s2}`;
};

defineExpose({ percentScale });
</script>

<template>
  <section class="Meter">
    <div class="Meter__heading">
      <div v-if="$slots.title" class="Meter__title">
        <slot name="title"></slot>
      </div>
      <div class="Meter__value b-text--secondary">
        {{ valueFormat }}
        <slot v-if="valueFormat !== 'N/A'" name="units"></slot>
      </div>
    </div>
    <svg width="100%" height="2px" class="Meter__scale">
      <defs>
        <pattern id="dashed" patternUnits="userSpaceOnUse" width="3" height="2">
          <path
            :d="getPath(3)"
            stroke-width="1.5"
            shape-rendering="auto"
            stroke="var(--p-button-contrast-background)"
            stroke-linecap="square"
          ></path>
        </pattern>
      </defs>

      <rect
        class="Meter__scale-max"
        :width="percentScale.max + '%'"
        height="100%"
        :x="percentScale.min + '%'"
        fill="url(#dashed)"
      />
      <rect class="Meter__scale-min" :width="percentScale.min + '%'" height="100%" />
    </svg>
    <div v-if="$slots.footer" class="Meter__footer">
      <slot name="footer"></slot>
    </div>
  </section>
</template>

<style lang="scss">
.Meter {
  display: flex;
  flex-direction: column;
  gap: 1px;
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
      fill: light-dark(#121212, #cacaca);
    }
  }

  .Meter__value,
  .Meter__footer {
    margin-left: auto;
    font-size: 0.875rem;
  }
}
</style>
