<script setup lang="ts">
import { computed } from 'vue';
import { Label } from '@/components/ui';
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput
} from '@/components/ui/number-field';
import type { RangeAmount } from '@/types/_UtilityTypes';

const range = defineModel<RangeAmount>({
  default: () => ({ min: null, max: null })
});

function useRangeField(key: keyof RangeAmount) {
  return computed<number | undefined>({
    get: () => range.value[key] ?? undefined,
    set: (v) => {
      const next = typeof v === 'number' && Number.isFinite(v) ? v : null;
      const r = { ...range.value, [key]: next };

      if (next !== null) {
        if (key === 'min' && r.max !== null && next > r.max) r.max = next;
        if (key === 'max' && r.min !== null && next < r.min) r.min = next;
      }

      range.value = r;
    }
  });
}

const min = useRangeField('min');
const max = useRangeField('max');
</script>

<template>
  <section class="RangeNumbers">
    <Label class="mb-1 pl-1" v-if="$slots.label">
      <slot name="label"></slot>
    </Label>
    <div class="flex gap-1 items-center w-full">
      <NumberField
        v-model="min"
        :min="0"
        :format-options="{ maximumFractionDigits: 4 }"
        :step="0.001"
        disableWheelChange
      >
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
      <span>–</span>
      <NumberField
        v-model="max"
        :min="0"
        :format-options="{ maximumFractionDigits: 4 }"
        :step="0.001"
      >
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
    </div>
  </section>
</template>

<style lang="scss">
.RangeNumbers {
  font-variant-numeric: tabular-nums;
}
</style>
