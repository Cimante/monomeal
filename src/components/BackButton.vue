<script setup lang="ts">
import { useRouter } from 'vue-router';
import { Button } from 'primevue';

const router = useRouter();
const props = defineProps({
  origin: {
    type: String,
    default: '/'
  }
});

const back = () =>
  window.history.state.back ? router.back() : router.replace(props.origin || '/');
</script>

<template>
  <Button
    class="back-btn"
    label="Back"
    severity="secondary"
    icon="mdi mdi-chevron-left"
    size="small"
    @click="back"
  ></Button>
</template>

<style lang="scss">
.back-btn.p-button {
  gap: 0.25rem;
  padding: 0.325rem 0.625rem;

  .p-button-icon {
    font-size: 1rem;
    margin-top: 2px;
  }
}
</style>
