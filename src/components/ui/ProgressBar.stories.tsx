import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from './ProgressBar';

const meta = {
  title: 'UI/ProgressBar',
  component: ProgressBar,
  args: { value: 80, tone: 'sage', label: 'План выполнен' },
  render: (args) => (
    <div style={{ width: 260 }}>
      <ProgressBar {...args} />
    </div>
  ),
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sage: Story = {};

export const Peach: Story = { args: { value: 48, tone: 'peach' } };

export const Sky: Story = { args: { value: 64, tone: 'sky' } };

export const Complete: Story = { args: { value: 100 } };
