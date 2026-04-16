import { createWebHistory, createRouter } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: readonly RouteRecordRaw[] = [
  {
    path: '/',
    name: 'MainView',
    component: () => import('@/views/MainView.vue'),
    children: [
      {
        name: 'Index',
        path: '',
        component: () => import('@/pages/Index.vue')
      },
      {
        name: 'Nutrients',
        path: '/nutrients',
        component: () => import('@/pages/Nutrients.vue')
      },
      {
        name: 'Diets',
        path: '/diets',
        component: () => import('@/pages/Diets.vue')
      },
      {
        name: 'Ingredients',
        path: '/ingredients',
        component: () => import('@/pages/Ingredients.vue')
      },
      {
        name: 'Recipes',
        path: '/recipes',
        component: () => import('@/pages/Recipes.vue')
      },
      {
        name: 'Products',
        path: '/products',
        component: () => import('@/pages/Products.vue')
      },
      {
        name: 'Users',
        path: '/users',
        component: () => import('@/pages/Users.vue')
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

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
