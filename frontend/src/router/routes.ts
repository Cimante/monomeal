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
        component: () => import('@/pages/IndexPage.vue')
      },
      {
        name: 'Nutrients',
        path: '/nutrients',
        meta: {
          title: 'Нутриенты'
        },
        component: () => import('@/pages/NutrientsPage.vue')
      },
      {
        name: 'Ingredients',
        path: '/ingredients',
        meta: {
          title: 'Ингредиенты'
        },
        component: () => import('@/pages/IngredientsPage.vue')
      },
      {
        name: 'Recipes',
        path: '/recipes',
        meta: {
          title: 'Рецепты'
        },
        component: () => import('@/pages/RecipesPage.vue')
      },
      {
        name: 'Products',
        path: '/products',
        meta: {
          title: 'Продукты'
        },
        component: () => import('@/pages/ProductsPage.vue')
      },
      {
        name: 'Users',
        path: '/users',
        meta: {
          title: 'Пользователи'
        },
        component: () => import('@/pages/UsersPage.vue')
      },
      {
        name: 'TestMeal',
        path: '/test',
        meta: {
          title: 'Тестовый режим'
        },
        component: () => import('@/pages/TestMealPage.vue')
      },
      {
        name: 'Meals',
        path: '/meals',
        meta: {
          title: 'Подбор'
        },
        component: () => import('@/pages/MealsPage.vue')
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
