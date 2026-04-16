<script setup lang="ts">
import { Button, Skeleton } from 'primevue';
import useModalStore from '@/composables/useModalStore';
import BackButton from '@/components/BackButton.vue';
import Sensitive from '@/components/Sensitive.vue';

const { openModal } = useModalStore();
</script>

<template>
  <div>
    <BackButton />
    <h1 class="b-heading">About page</h1>

    <p class="b-text">
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed modi sint autem dolorem
      distinctio. Inventore molestias beatae perspiciatis quam deserunt libero voluptatibus quaerat.
      Blanditiis quidem tempore architecto, numquam necessitatibus at neque, a doloribus, adipisci
      cupiditate <Sensitive>delectus</Sensitive> consectetur ipsam culpa sunt!
    </p>

    <p class="b-text">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis vitae mollitia a dolorum
      culpa laborum voluptatibus, exercitationem qui quibusdam, odio excepturi libero! Autem
      excepturi amet labore, rem accusamus aperiam odio quis, blanditiis culpa inventore architecto,
      mollitia sed ad facere! Ratione!
    </p>

    <Button
      icon="mdi mdi-apple"
      label="Open Modal"
      size="small"
      severity="secondary"
      @click="openModal(Skeleton, { width: '20rem', height: '12rem' }, 'Title')"
    ></Button>
  </div>
</template>
