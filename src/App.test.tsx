import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('FitSpace routing', () => {
  it('renders the landing page hero and primary call to action', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: /FitSpace — Твой фитнес/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Я тренер/ })).toHaveAttribute(
      'href',
      '/dashboard/trainer',
    );
    expect(screen.getByRole('link', { name: /Я тренируюсь/ })).toHaveAttribute(
      'href',
      '/dashboard/client',
    );
  });

  it('renders the trainer cabinet with clients and a schedule', () => {
    renderAt('/dashboard/trainer');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Кабинет тренера' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Активных клиентов/ }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('progressbar')).toHaveLength(4);
    expect(screen.getByText('Чат с клиентом')).toBeInTheDocument();
  });

  it('renders the client diary with trackers', () => {
    renderAt('/dashboard/client');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Дневник клиента' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Моя тренировка на сегодня')).toBeInTheDocument();
    expect(screen.getByText('Трекер выпитой воды')).toBeInTheDocument();
  });

  it('renders pricing plans', () => {
    renderAt('/pricing');

    expect(
      screen.getByRole('heading', { level: 1, name: /Платите за результат/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Попробовать 14 дней' }),
    ).toBeInTheDocument();
  });

  it('sends an unknown route to the 404 page', () => {
    renderAt('/missing-page');

    expect(
      screen.getByRole('heading', { name: 'Такой страницы нет' }),
    ).toBeInTheDocument();
  });
});

describe('Login flow', () => {
  it('validates the email field', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(screen.getByRole('button', { name: /Войти как тренер/ }));

    expect(screen.getByText(/Введите email/)).toBeInTheDocument();
  });

  it('opens the client diary after choosing the client role', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(screen.getByRole('tab', { name: 'Я клиент' }));
    await user.type(screen.getByLabelText('Email'), 'anna@fitspace.ru');
    await user.click(screen.getByRole('button', { name: /Войти как клиент/ }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Дневник клиента' }),
    ).toBeInTheDocument();
  });
});
