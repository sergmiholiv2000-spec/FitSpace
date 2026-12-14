import type { Meta, StoryObj } from '@storybook/react';
import { WaterTracker } from './WaterTracker';

const meta = {
  title: 'Widgets/WaterTracker',
  component: WaterTracker,
  decorators: [
    (Story) => (
      <div style={{ width: 300, padding: 18, background: '#fffdf8', borderRadius: 18 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WaterTracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Halfway: Story = {};

export const Empty: Story = { args: { initiallyFilled: 0 } };

export const GoalReached: Story = { args: { initiallyFilled: 8 } };
