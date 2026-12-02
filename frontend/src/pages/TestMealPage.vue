<script setup lang="ts">
import { Separator, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';
import MealsList from '@/components/app/MealsList.vue';
import NutrientProfile from '@/components/app/NutrientProfile.vue';
</script>

<template>
  <section>
    <h1 class="b-heading">Тест приёма пищи</h1>
    <Separator class="my-2" />

    <Tabs default-value="0">
      <TabsList>
        <TabsTrigger value="0">Приемы пищи</TabsTrigger>
        <TabsTrigger value="1">Нутриентный профиль</TabsTrigger>
      </TabsList>
      <TabsContent value="0">
        <MealsList class="mt-1 pl-1" />
      </TabsContent>
      <TabsContent value="1">
        <NutrientProfile class="mt-1 pl-1" />
      </TabsContent>
    </Tabs>
  </section>
</template>
