import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';

import './assets/styles/globals.css';
import './assets/styles/main.scss';

import App from './App.vue';

const app = createApp(App);
const pinia = createPinia();

app.use(router);
app.use(pinia);

router.isReady().then(() => app.mount('#app'));
