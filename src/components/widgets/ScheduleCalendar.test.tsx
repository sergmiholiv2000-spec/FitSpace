import { render, screen } from '@testing-library/react';
import { ScheduleCalendar } from './ScheduleCalendar';
import type { ScheduleEvent } from './ScheduleCalendar';

const EVENTS: ScheduleEvent[] = [
  { id: 'inside', day: 0, start: '10:00', duration: 1, title: 'В окне', tone: 'sage' },
  { id: 'before', day: 1, start: '08:00', duration: 1, title: 'До окна', tone: 'peach' },
  { id: 'after', day: 2, start: '16:00', duration: 2, title: 'За окном', tone: 'sky' },
  { id: 'edge', day: 3, start: '16:00', duration: 1, title: 'По нижнему краю', tone: 'sand' },
];

describe('ScheduleCalendar', () => {
  it('renders only events that fit into the visible hour window', () => {
    render(
      <ScheduleCalendar events={EVENTS} startHour={9} hours={8} showLegend={false} />,
    );

    expect(screen.getByText('В окне')).toBeInTheDocument();
    expect(screen.getByText('По нижнему краю')).toBeInTheDocument();
    expect(screen.queryByText('До окна')).not.toBeInTheDocument();
    expect(screen.queryByText('За окном')).not.toBeInTheDocument();
  });

  it('does not expose decorative events as buttons', () => {
    render(
      <ScheduleCalendar events={EVENTS} startHour={9} hours={8} showLegend={false} />,
    );

    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('labels events with their time range and client', () => {
    render(
      <ScheduleCalendar
        events={[{ id: 'e', day: 0, start: '13:00', duration: 3, title: 'Силовая', client: 'Анна В.' }]}
        startHour={9}
        hours={8}
        showLegend={false}
      />,
    );

    expect(screen.getByText(/Анна В\./)).toBeInTheDocument();
    expect(screen.getByText('13:00–16:00')).toBeInTheDocument();
  });
});
