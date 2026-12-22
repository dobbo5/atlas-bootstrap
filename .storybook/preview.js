import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/js/main.js';

/** @type {import('@storybook/html-vite').Preview} */
export default {
  tags: ['autodocs'],
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-bs-theme',
    }),
  ],
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i },
    },
    options: {
      storySort: { order: ['Introduction', 'Components', 'Patterns'] },
    },
  },
};
