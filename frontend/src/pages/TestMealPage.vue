<script setup lang="ts">
import { Separator, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';
import MealsList from '@/components/app/MealsList.vue';
import NutrientProfile from '@/components/app/NutrientProfile.vue';
import MealsPage from '@/pages/MealsPage.vue';
</script>

<template>
  <section>
    <h1 class="b-heading">Тест приёма пищи</h1>
    <Separator class="my-2" />

    <Tabs default-value="0">
      <TabsList class="mb-1">
        <TabsTrigger value="0">Приемы пищи</TabsTrigger>
        <TabsTrigger value="1">Нутриентный профиль</TabsTrigger>
        <TabsTrigger value="2">Подбор рациона</TabsTrigger>
      </TabsList>
      <TabsContent value="0">
        <MealsList class="pl-1" />
      </TabsContent>
      <TabsContent value="1">
        <NutrientProfile class="pl-1" />
      </TabsContent>
      <TabsContent value="2">
        <MealsPage class="pl-1" />
      </TabsContent>
    </Tabs>
  </section>
</template>
