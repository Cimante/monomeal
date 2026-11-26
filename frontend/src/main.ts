import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';

import ToastService from 'primevue/toastservice';
import ConfirmationService from 'primevue/confirmationservice';
import PrimeVue from 'primevue/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import './assets/styles/globals.css';
import './assets/styles/main.scss';

import App from './App.vue';

const app = createApp(App);
const pinia = createPinia();

const DefautPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{sky.50}',
      100: '{sky.100}',
      200: '{sky.200}',
      300: '{sky.300}',
      400: '{sky.400}',
      500: '{sky.500}',
      600: '{sky.600}',
      700: '{sky.700}',
      800: '{sky.800}',
      900: '{sky.900}',
      950: '{sky.950}'
    }
  }
});

app.use(router);
app.use(pinia);
app.use(PrimeVue, {
  license:
    'eyJpZCI6IjkxNzk3ZWRmLTllZGEtNGEyNy04NzRiLThkM2ZmZWNlYzc1YyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODU5MTY2MTIsImV4cCI6MTgxNzQ1MjYxMn0.3SN5_QMOlTPDYQuXOKOMFgoy3Dz8SXD0H-TrX3nYFLLiOg0PeSLJAfWfzGaDG6wdK8-NV5cQCLcneVNwuokjAw',
  theme: {
    preset: DefautPreset,
    options: {
      darkModeSelector: '.dark'
    }
  }
});
app.use(ToastService);
app.use(ConfirmationService);

router.isReady().then(() => app.mount('#app'));
