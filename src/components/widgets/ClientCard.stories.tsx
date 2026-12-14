import type { Meta, StoryObj } from '@storybook/react';
import { ClientCard } from './ClientCard';

const meta = {
  title: 'Widgets/ClientCard',
  component: ClientCard,
  args: { name: 'Анна В.', plan: 80, note: '3 тренировки на неделе' },
  decorators: [
    (Story) => (
      <div style={{ width: 220 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ClientCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Good: Story = {};

export const Behind: Story = {
  args: { name: 'Гульнара В.', plan: 48, tone: 'sand', note: '1 тренировка на неделе' },
};

export const OnTrack: Story = {
  args: { name: 'Полина Р.', plan: 92, tone: 'sky', note: '4 тренировки на неделе' },
};
