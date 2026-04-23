<script setup lang="ts">
import { Divider } from 'primevue';
</script>

<template>
  <section>
    <h1 class="b-heading">Главная</h1>
    <Divider />

    <h4 class="b-heading">Client Todo</h4>
    <ul>
      <li>Перенести окна создания и редактирования рецепта и ингредиента</li>
      <li>
        Подсчитывать КБЖУ при редактировании рецепта, если хоть один ингредиент заполнен. Реактивно.
      </li>
      <li>Добавить WYSIWYG-редактор на место описаний.</li>
    </ul>

    <br />

    <h4 class="b-heading">Server Todo</h4>
    <ul>
      <li>Обновлять все рецепты, которые используют данный ингредиент</li>
      <li>Обновлять КБЖУ в рецептах, где ингредиенты изменили свои свойства</li>
    </ul>
  </section>
</template>
