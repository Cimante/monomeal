import type { RouteRecordRaw } from 'vue-router';

export const routes: readonly RouteRecordRaw[] = [
  {
    path: '/',
    name: 'MainView',
    component: () => import('@/views/MainView.vue'),
    children: [
      {
        name: 'Index',
        path: '',
        meta: {
          title: 'Главная'
        },
        component: () => import('@/pages/Index.vue')
      },
      {
        name: 'Nutrients',
        path: '/nutrients',
        meta: {
          title: 'Нутриенты'
        },
        component: () => import('@/pages/Nutrients.vue')
      },
      {
        name: 'Ingredients',
        path: '/ingredients',
        meta: {
          title: 'Ингредиенты'
        },
        component: () => import('@/pages/Ingredients.vue')
      },
      {
        name: 'Recipes',
        path: '/recipes',
        meta: {
          title: 'Рецепты'
        },
        component: () => import('@/pages/Recipes.vue')
      },
      {
        name: 'Products',
        path: '/products',
        meta: {
          title: 'Продукты'
        },
        component: () => import('@/pages/Products.vue')
      },
      {
        name: 'Users',
        path: '/users',
        meta: {
          title: 'Пользователи'
        },
        component: () => import('@/pages/Users.vue')
      },
      {
        name: 'TestMeal',
        path: '/test',
        meta: {
          title: 'Тестовый режим'
        },
        component: () => import('@/pages/TestMeal.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)',
    component: () => import('@/views/MainView.vue'),
    redirect: { name: 'not-found' },
    children: []
  }
];

export const getRoutesByPath = (path: string) =>
  routes.find((route) => route.path === path)?.children || [];
