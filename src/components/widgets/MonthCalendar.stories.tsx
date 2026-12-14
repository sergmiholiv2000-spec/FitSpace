import type { Meta, StoryObj } from '@storybook/react';
import { MonthCalendar } from './MonthCalendar';

const meta = {
  title: 'Widgets/MonthCalendar',
  component: MonthCalendar,
  args: { startOffset: 1, days: 30 },
  decorators: [
    (Story) => (
      <div style={{ width: 240, padding: 16, background: '#fffdf8', borderRadius: 18 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MonthCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const December: Story = {};

export const NoSessions: Story = { args: { sessions: {} } };
