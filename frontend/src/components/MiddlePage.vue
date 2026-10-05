<script setup lang="ts">
const props = defineProps({
  max: {
    type: Number,
    default: 800,
    validator: (value: number) => value > 0
  }
});
</script>

<template>
  <section class="middle-page" :style="{ 'max-width': props.max + 'px' }">
    <div class="page" v-if="$slots.default">
      <slot></slot>
    </div>
  </section>
</template>

<style lang="scss">
.middle-page {
  margin: 0 auto;
  width: 95vw;
  padding-top: 1rem;
  padding-bottom: 4rem;
}
</style>
