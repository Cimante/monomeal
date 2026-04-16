<script setup lang="ts"></script>

<template>
  <section class="not-found">
    <i class="mdi mdi-alert-decagram-outline"></i>
    <pre class="title">Page not found</pre>
  </section>
</template>

<style lang="scss" scoped>
section.not-found {
  position: fixed;
  top: 25%;
  left: 50%;
  transform: translate(-50%, -25%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;

  .mdi {
    font-size: 5rem;
  }

  .title {
    font-size: 2rem;
  }
}
</style>
