import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 still uses the legacy Sass APIs:
        // https://getbootstrap.com/docs/5.3/getting-started/vite/
        silenceDeprecations: ['import', 'color-functions', 'global-builtin', 'if-function'],
      },
    },
  },
});
