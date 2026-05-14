<script setup lang="ts">
import { Menubar } from 'primevue';
import type { MenuItem } from 'primevue/menuitem';
import { getRoutesByPath } from '@/router/routes.ts';
import ChangeTheme from '@/components/ChangeTheme.vue';

const newItems: MenuItem[] = getRoutesByPath('/').map((route): MenuItem => {
  return {
    label: route.meta && route.meta.title ? String(route.meta.title) : '???',
    route: route.path.length > 1 ? route.path : '/'
  };
});
</script>

<template>
  <Menubar :model="newItems" class="Menubar">
    <template #item="{ item }">
      <RouterLink
        v-if="item.route"
        :to="item.route"
        v-slot="{ isExactActive, href, navigate }"
        custom
      >
        <a
          class="Menubar__link"
          :class="{ 'link-active': isExactActive }"
          :href="href"
          @click="navigate"
        >
          <span :class="item.icon" v-if="item.icon"></span>
          <span>{{ item.label }}</span>
        </a>
      </RouterLink>

      <a v-else :href="item.url" target="_blank">
        <span :class="item.icon"></span>
        <span>{{ item.label }}</span>
      </a>
    </template>
    <template #end>
      <ChangeTheme />
    </template>
  </Menubar>
</template>

<style lang="scss">
.Menubar {
  margin: 0.25rem;
  position: sticky;
  top: 0.25rem;
  z-index: 990;

  &.p-menubar {
    background-color: color-mix(in srgb, var(--p-menubar-background), transparent 20%);
    backdrop-filter: blur(4px);
  }

  &__link {
    display: inline-flex;
    gap: 0.25rem;
    align-items: end;
    padding: 0.25rem 0.5rem;
    text-decoration: none;
    color: var(--p-menubar-color);
    line-height: 1.125;
    transition: color 0.2s;

    &.link-active {
      color: var(--p-primary-color);
    }
  }

  .p-menubar-item.p-focus > .p-menubar-item-content {
    background: transparent;
  }
}

html.dark {
  .p-menubar {
    background-color: color-mix(in srgb, var(--p-menubar-background), transparent 15%);
  }
}
</style>
