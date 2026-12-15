import type { Preview } from '@storybook/react-vite';
import '../src/fonts.css';
import '../src/styles.css';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '색상 테마',
      toolbar: {
        title: '테마',
        dynamicTitle: true,
        items: [
          { value: 'light', title: '라이트', icon: 'sun' },
          { value: 'dark', title: '다크', icon: 'moon' },
        ],
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.classList.toggle(
        'dark',
        globals.theme === 'dark',
      );
      return Story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
