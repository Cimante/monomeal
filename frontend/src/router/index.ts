import { createWebHistory, createRouter } from 'vue-router';
import { routes } from '@/router/routes';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
