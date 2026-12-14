import type { Meta, StoryObj } from '@storybook/react';
import { WorkoutChecklist } from './WorkoutChecklist';

const meta = {
  title: 'Widgets/WorkoutChecklist',
  component: WorkoutChecklist,
  decorators: [
    (Story) => (
      <div style={{ width: 300, padding: 18, background: '#fffdf8', borderRadius: 18 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkoutChecklist>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {};

export const Empty: Story = { args: { initiallyDone: [] } };

export const AlmostDone: Story = { args: { initiallyDone: [0, 1, 2, 3] } };

export const Finished: Story = { args: { initiallyDone: [0, 1, 2, 3, 4] } };
