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
        name: 'About',
        path: '/about',
        component: () => import('@/pages/About.vue')
      }
    ]
  },
  {
    path: '/',
    component: () => import('@/views/MainView.vue'),
    children: [
      {
        path: '404',
        name: 'not-found',
        component: () => import('@/pages/404.vue')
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
