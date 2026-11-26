<script setup lang="ts">
import { ref, watch } from 'vue';
import { Label } from '@/components/ui';
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput
} from '@/components/ui/number-field';

const props = defineProps<{
  defaultValues: {
    min: number;
    max: number;
  };
}>();

const { min, max } = { ...props.defaultValues };

const range = ref<Record<string, number | null>>({
  min,
  max
});

const emit = defineEmits(['change']);

const minChangeHandler = (v: number | undefined) => {
  if (typeof v === 'undefined') return;
  range.value.max = v > Number(range.value.max) ? v : range.value.max;
};

const maxChangeHandler = (v: number | undefined) => {
  if (typeof v === 'undefined') return;
  range.value.min = v < Number(range.value.min) ? v : range.value.min;
};

watch(range, (v) => emit('change', v), {
  deep: true
});
</script>

<template>
  <section class="RangeNumbers">
    <Label class="mb-1 pl-1" v-if="$slots.label">
      <slot name="label"></slot>
    </Label>
    <div class="flex gap-0.5 items-center w-full">
      <NumberField
        :default-value="min"
        :min="0"
        :format-options="{ maximumFractionDigits: 4 }"
        :step="0.001"
        v-model.number="range.min"
        @update:modelValue="minChangeHandler($event)"
      >
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput @blur="minChangeHandler($event)" />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
      <span>&nbsp;—&nbsp;</span>
      <NumberField
        :default-value="max"
        :min="0"
        :format-options="{ maximumFractionDigits: 4 }"
        :step="0.001"
        v-model.number="range.max"
        @update:modelValue="maxChangeHandler($event)"
      >
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput @input="maxChangeHandler($event)" />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
    </div>
  </section>
</template>
