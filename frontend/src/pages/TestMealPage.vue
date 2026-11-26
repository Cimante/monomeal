<script setup lang="ts">
import { Tabs, Tab, TabList, TabPanels, TabPanel } from 'primevue';
import { Separator } from '@/components/ui';
import MealsList from '@/components/app/MealsList.vue';
import NutrientProfile from '@/components/app/NutrientProfile.vue';
</script>

<template>
  <section>
    <h1 class="b-heading">Тест приёма пищи</h1>
    <Separator class="my-2" />

    <Tabs value="0">
      <TabList>
        <Tab value="0">Приемы пищи</Tab>
        <Tab value="1">Нутриентный профиль</Tab>
      </TabList>
      <TabPanels>
        <TabPanel value="0">
          <MealsList />
        </TabPanel>
        <TabPanel value="1">
          <NutrientProfile />
        </TabPanel>
      </TabPanels>
    </Tabs>
  </section>
</template>
