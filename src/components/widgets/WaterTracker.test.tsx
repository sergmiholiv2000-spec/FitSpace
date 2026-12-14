import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaterTracker } from './WaterTracker';

describe('WaterTracker', () => {
  it('shows the initial amount of water', () => {
    render(<WaterTracker initiallyFilled={4} />);

    expect(screen.getByText('4 / 8 стаканов')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Стакан 4 из 8' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Стакан 5 из 8' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('fills every glass up to the clicked one', async () => {
    const user = userEvent.setup();
    render(<WaterTracker initiallyFilled={4} />);

    await user.click(screen.getByRole('button', { name: 'Стакан 6 из 8' }));

    expect(screen.getByText('6 / 8 стаканов')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Стакан 6 из 8' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('empties the last filled glass when clicked again', async () => {
    const user = userEvent.setup();
    render(<WaterTracker initiallyFilled={4} />);

    await user.click(screen.getByRole('button', { name: 'Стакан 4 из 8' }));

    expect(screen.getByText('3 / 8 стаканов')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Стакан 4 из 8' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('supports an empty day and a finished goal', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<WaterTracker initiallyFilled={0} />);
    expect(screen.getByText('0 / 8 стаканов')).toBeInTheDocument();
    unmount();

    render(<WaterTracker initiallyFilled={8} />);
    expect(screen.getByText('8 / 8 стаканов')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Стакан 8 из 8' }));
    expect(screen.getByText('7 / 8 стаканов')).toBeInTheDocument();
  });
});
