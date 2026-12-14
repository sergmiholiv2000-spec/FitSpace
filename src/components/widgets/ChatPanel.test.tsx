import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChatPanel } from './ChatPanel';

describe('ChatPanel', () => {
  it('renders the conversation history', () => {
    render(<ChatPanel clientName="Анна В." />);

    expect(screen.getByText('Чат с клиентом')).toBeInTheDocument();
    expect(screen.getByText(/Анна В\. · онлайн/)).toBeInTheDocument();
    expect(screen.getByRole('log').children).toHaveLength(4);
  });

  it('sends a typed message and clears the input', async () => {
    const user = userEvent.setup();
    render(<ChatPanel />);

    const input = screen.getByLabelText('Сообщение клиенту');
    await user.type(input, 'До встречи в среду');
    await user.click(screen.getByRole('button', { name: 'Отправить сообщение' }));

    expect(screen.getByText('До встречи в среду')).toBeInTheDocument();
    expect(input).toHaveValue('');
    expect(screen.getByRole('log').children).toHaveLength(5);
  });

  it('does not send an empty message', async () => {
    const user = userEvent.setup();
    render(<ChatPanel />);

    await user.click(screen.getByRole('button', { name: 'Отправить сообщение' }));
    expect(screen.getByRole('log').children).toHaveLength(4);
  });

  it('sends a quick reply', async () => {
    const user = userEvent.setup();
    render(<ChatPanel />);

    await user.click(screen.getByRole('button', { name: 'Отлично!' }));

    expect(screen.getAllByText('Отлично!')).toHaveLength(2);
    expect(screen.getByRole('log').children).toHaveLength(5);
  });
});
