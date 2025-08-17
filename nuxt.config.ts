import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  components: [
    '~/components',
    {
      path: '~/components/shared',
      pathPrefix: false,
    },
  ],
  css: ['~/assets/style/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
});
