import { shallowRef, readonly, computed } from 'vue';

export default function useTheme() {
  const theme = shallowRef(window.localStorage.getItem('theme'));

  if (!theme.value || !['light', 'dark'].includes(theme.value)) {
    const matchTheme = window.matchMedia('(prefers-color-scheme: dark)');
    theme.value = matchTheme.matches ? 'dark' : 'light';

    window.localStorage.setItem('theme', theme.value);
  }

  if (theme.value === 'dark') {
    document.documentElement.classList.add('dark');
  }

  const isDark = computed(() => theme.value === 'dark');

  const toggle = () => {
    document.documentElement.classList.toggle('dark');
    const newTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

    theme.value = newTheme;
    window.localStorage.setItem('theme', newTheme);
  };

  return {
    isDark: readonly(isDark),
    toggle
  };
}
