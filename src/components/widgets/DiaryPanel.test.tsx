import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DiaryPanel } from './DiaryPanel';

describe('DiaryPanel', () => {
  it('sends a request to the trainer', async () => {
    const user = userEvent.setup();
    render(<DiaryPanel trainerName="Анна В." />);

    await user.click(screen.getByRole('button', { name: 'Связаться с тренером' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Анна В. получила ваш запрос и ответит в чате сегодня.',
    );
    expect(screen.getByRole('button', { name: 'Запрос отправлен' })).toBeDisabled();
  });

  it('collapses and expands the diary', async () => {
    const user = userEvent.setup();
    render(<DiaryPanel />);

    expect(screen.getByText('Моя тренировка на сегодня')).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Свернуть дневник' }));
    expect(screen.getByRole('button', { name: 'Развернуть дневник' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByText('Моя тренировка на сегодня')).not.toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Развернуть дневник' }));
    expect(screen.getByText('Моя тренировка на сегодня')).toBeVisible();
  });
});
