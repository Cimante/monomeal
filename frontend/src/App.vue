<script setup lang="ts">
import { shallowRef, onMounted } from 'vue';
import { useStore as useNutrientStore } from '@/store/nutrientStore';
import { useStore as useIngredientStore } from '@/store/ingredientStore';

const n = useNutrientStore();
const i = useIngredientStore();
const isLoaded = shallowRef(false);
const isError = shallowRef(false);

onMounted(() => {
  Promise.all([i.loadIngredients(), n.loadNutrients()])
    .then(() => {
      isLoaded.value = true;
    })
    .catch(() => {
      isError.value = true;
    });
});
</script>

<template>
  <section>
    <RouterView v-if="isLoaded"></RouterView>
    <pre v-else-if="isError">Не можем загрузить данные :(</pre>
  </section>
</template>
