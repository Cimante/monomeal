<script setup lang="ts">
import type { INutrientAmount } from '@/types/Nutrient';
import { computed, ref, watch } from 'vue';
import RangeMeter from '@/components/meters/RangeMeter.vue';
import normalize from '@/ext/floatNormalize';

const props = defineProps<{
  leucine: INutrientAmount['amount'] | undefined;
  isoleucine: INutrientAmount['amount'] | undefined;
  valine: INutrientAmount['amount'] | undefined;
  maxRange: number;
}>();

if (import.meta.env.NODE_ENV !== 'production' && props.maxRange <= 0) {
  console.warn(
    `[Vue warn]: Invalid prop: custom validator check failed for prop "maxRange". Expected value greater than 0, got ${props.maxRange}.`
  );
}

const corrMin = ref({
  leucine: Number(props.leucine?.min),
  isoleucine: Number(props.isoleucine?.min),
  valine: Number(props.valine?.min)
});
const corrMax = ref({
  leucine: Number(props.leucine?.max),
  isoleucine: Number(props.isoleucine?.max),
  valine: Number(props.valine?.max)
});

const balance = computed(() => {
  if (!validation.value) return { min: 0, max: 0 };

  const balanceMin = Object.values(corrMin.value)
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  const balanceMax = Object.values(corrMax.value)
    .filter((item) => item !== null)
    .reduce((acc, curr) => acc + curr, 0);

  return { min: balanceMin, max: balanceMax };
});

const validation = computed(() => {
  return Boolean(props.leucine && props.isoleucine && props.valine);
});

watch(
  validation,
  (v) => {
    if (!v) return;

    corrMin.value = {
      leucine: normalize(Number(props.leucine?.min)),
      isoleucine: normalize(Number(props.isoleucine?.min)),
      valine: normalize(Number(props.valine?.min))
    };

    corrMax.value = {
      leucine: normalize(Number(props.leucine?.max)),
      isoleucine: normalize(Number(props.isoleucine?.max)),
      valine: normalize(Number(props.valine?.max))
    };
  },
  {
    once: true
  }
);

const ratio = computed(() => {
  if (!validation.value) return { min: 'N/A', max: 'N/A' };

  const rMin = Math.min(
    ...Object.values(corrMin.value).filter((item) => item !== null && item !== 0)
  );
  const rMax = Math.min(
    ...Object.values(corrMax.value).filter((item) => item !== null && item !== 0)
  );

  return {
    min: `${normalize(corrMin.value.leucine / rMin)}:${normalize(corrMin.value.isoleucine) / rMin}:${normalize(corrMin.value.valine / rMin)}`,
    max: `${normalize(corrMax.value.leucine / rMax)}:${normalize(corrMax.value.isoleucine / rMax)}:${normalize(corrMax.value.valine / rMax)}`
  };
});
</script>

<template>
  <section class="bcaa">
    <RangeMeter :range="{ min: 0, max: maxRange }" :value="balance">
      <template #title>BCAA</template>
      <template #footer>
        <span class="b-text--secondary">
          {{ ratio.min }}
          <span v-if="ratio.min !== ratio.max">– {{ ratio.max }}</span>
        </span>
      </template>
    </RangeMeter>
  </section>
</template>
