import type { Meta, StoryObj } from '@storybook/react';
import { ScheduleCalendar, TRAINER_EVENTS, CLIENT_EVENTS } from './ScheduleCalendar';

const meta = {
  title: 'Widgets/ScheduleCalendar',
  component: ScheduleCalendar,
  args: { events: TRAINER_EVENTS, todayIndex: 3 },
  decorators: [
    (Story) => (
      <div style={{ width: 720, padding: 20, background: '#fffdf8', borderRadius: 22 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ScheduleCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TrainerWeek: Story = {};

export const WithoutLegend: Story = { args: { showLegend: false } };

export const ClientWeek: Story = { args: { events: CLIENT_EVENTS, hours: 10 } };
