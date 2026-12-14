import type { Meta, StoryObj } from '@storybook/react';
import { ActivityChart } from './ActivityChart';

const meta = {
  title: 'Widgets/ActivityChart',
  component: ActivityChart,
  args: { height: 90 },
  render: (args) => (
    <div style={{ width: 260, padding: 16, background: '#fffdf8', borderRadius: 18 }}>
      <ActivityChart {...args} />
    </div>
  ),
} satisfies Meta<typeof ActivityChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Week: Story = {};

export const Peach: Story = { args: { tone: 'peach' } };

export const NoLabels: Story = { args: { showLabels: false, height: 60 } };
