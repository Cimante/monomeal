<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu';
import { getRoutesByPath } from '@/router/routes.ts';
import ChangeTheme from '@/components/app/ChangeTheme.vue';
import { useRoute } from 'vue-router';

const route = useRoute();
console.log(route);

const newItems = getRoutesByPath('/').map((route) => {
  return {
    label: route.meta && route.meta.title ? String(route.meta.title) : '???',
    route: route.path.length > 1 ? route.path : '/'
  };
});
</script>

<template>
  <NavigationMenu class="Menubar">
    <NavigationMenuList>
      <NavigationMenuItem v-for="item in newItems" :key="item.label">
        <RouterLink :to="item.route">
          <NavigationMenuLink
            :class="[navigationMenuTriggerStyle(), { active: item.route === route.fullPath }]"
          >
            {{ item.label }}
          </NavigationMenuLink>
        </RouterLink>
      </NavigationMenuItem>
      <NavigationMenuItem class="ml-auto">
        <ChangeTheme />
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>

<style lang="scss">
.Menubar {
  margin: 0.25rem;
  position: sticky;
  top: 0.25rem;
  z-index: 10;
  backdrop-filter: blur(4px);
  padding: var(--spacing);
  border: 1px solid color-mix(in oklab, var(--ring) 50%, transparent);
  border-radius: 5px;
  background-color: color-mix(in oklab, var(--background) 70%, transparent);

  & > div {
    width: 100vw;
  }

  .active {
    background-color: var(--secondary);
  }

  .ChangeTheme {
    margin-left: auto;
  }
}
</style>
