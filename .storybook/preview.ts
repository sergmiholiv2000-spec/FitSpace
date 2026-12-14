import type { Preview } from '@storybook/react';
import '../src/index.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'cream',
      values: [
        { name: 'cream', value: '#f7f5ef' },
        { name: 'paper', value: '#fffdf8' },
        { name: 'sage', value: '#e9f0e4' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['UI', 'Widgets', 'Landing', 'Layout'],
      },
    },
  },
};

export default preview;
