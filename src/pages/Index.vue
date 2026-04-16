<script setup lang="ts">
import useMobile from '@/composables/useMobile';
import Collapse from '@/components/Collapse.vue';
import EdgyCard from '@/components/EdgyCard.vue';

const mobile = useMobile();
</script>

<template>
  <section>
    <h1 class="b-heading">Index page</h1>
    <h2 class="b-heading">Heading 2</h2>
    <h3 class="b-heading">Heading 3</h3>
    <h4 class="b-heading">Heading 4</h4>
    <h5 class="b-heading">Heading 5</h5>
    <h6 class="b-heading">Heading 6</h6>
    <br />

    <p class="b-text">
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam incidunt eum fugiat nesciunt
      neque? Delectus suscipit error ducimus esse rerum reprehenderit blanditiis laborum
      consequuntur fuga at! Natus consectetur quis sed.
    </p>

    <br />

    <a href="#" class="b-link-underline b-text">Link underline</a>

    <!-- <img src="https://avatar.iran.liara.run/public" alt="" width="140" height="140" /> -->

    <p class="b-text-mono">Mobile: {{ mobile }}</p>

    <Collapse>
      <template #title>
        <h3 class="b-text">Click me</h3>
      </template>
      <template #icon>
        <i class="mdi mdi-chevron-down"></i>
      </template>
      <template #content>
        <span class="b-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti hic cupiditate non iusto
          nesciunt est. Reprehenderit porro qui minima voluptatum repellat voluptas neque
          reiciendis? Et cupiditate esse error magnam cum?
        </span>
      </template>
    </Collapse>

    <br />
    <EdgyCard type="info"></EdgyCard>
  </section>
</template>
