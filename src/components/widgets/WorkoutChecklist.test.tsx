import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkoutChecklist } from './WorkoutChecklist';

describe('WorkoutChecklist', () => {
  it('starts with two of five exercises completed', () => {
    render(<WorkoutChecklist />);

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByText(/Выполнено/)).toHaveTextContent('Выполнено 2 из 5');
    expect(screen.getByRole('button', { name: 'Упражнение 1' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Упражнение 5' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('toggles an exercise and recalculates progress', async () => {
    const user = userEvent.setup();
    render(<WorkoutChecklist />);

    await user.click(screen.getByRole('button', { name: 'Упражнение 3' }));
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '60');
    expect(screen.getByText(/Выполнено/)).toHaveTextContent('Выполнено 3 из 5');

    await user.click(screen.getByRole('button', { name: 'Упражнение 1' }));
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
  });

  it('celebrates a finished workout', async () => {
    const user = userEvent.setup();
    render(<WorkoutChecklist />);

    for (const index of [3, 4, 5]) {
      await user.click(screen.getByRole('button', { name: `Упражнение ${index}` }));
    }

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByRole('status')).toHaveTextContent('Тренировка дня закрыта');
  });
});
