<script setup lang="ts">
import { Divider } from 'primevue';
</script>

<template>
  <section>
    <h1 class="b-heading">Главная</h1>
    <Divider />

    <h4 class="b-heading">Client Todo</h4>
    <ul>
      <li>
        <span>Перенести окна создания и редактирования</span>
        <ul>
          <li><del>Нутриентов</del></li>
          <li>Ингредиентов</li>
          <li>Рецептов</li>
        </ul>
      </li>
      <li>
        Подсчитывать КБЖУ при редактировании рецепта, если хоть один ингредиент заполнен. Реактивно;
      </li>
      <li><del>Добавить WYSIWYG-редактор на место ингредиентов.</del></li>
      <li>
        Прикрутить loading state везде, где я обращаюсь к API. Пока БД локальная - этого не заметно.
      </li>
    </ul>

    <br />

    <h4 class="b-heading">Server Todo</h4>
    <ul>
      <li>Обновлять все рецепты, которые используют данный ингредиент;</li>
      <li>Обновлять КБЖУ в рецептах, где ингредиенты изменили свои свойства;</li>
      <li>Добавить коллекцию Labels/Tags. Использовать её везде, где можно указать ярлыки;</li>
    </ul>
  </section>
</template>
