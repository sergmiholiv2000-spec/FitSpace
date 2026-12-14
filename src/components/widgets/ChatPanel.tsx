import { useEffect, useRef, useState } from 'react';
import { Avatar } from '../ui/Avatar';
import { Icon } from '../ui/Icon';
import { cx } from '../../lib/cx';

export type ChatMessage = {
  id: string;
  from: 'trainer' | 'client';
  text: string;
  time: string;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'm1', from: 'client', text: 'Здравствуйте! Сделала тренировку, всё по плану 💪', time: '09:41' },
  { id: 'm2', from: 'trainer', text: 'Отлично! Как ощущения после приседаний?', time: '09:42' },
  { id: 'm3', from: 'client', text: 'Ноги немного гудят, но терпимо)', time: '09:44' },
  {
    id: 'm4',
    from: 'trainer',
    text: 'Добавьте растяжку на 5 минут и отдых. Завтра — лёгкое кардио.',
    time: '09:45',
  },
];

const QUICK_REPLIES = ['Отлично!', 'Как самочувствие?', 'Пришлите фото прогресса'];

export type ChatPanelProps = {
  clientName?: string;
  messages?: ChatMessage[];
  className?: string;
};

export function ChatPanel({
  clientName = 'Анна В.',
  messages: initialMessages = INITIAL_MESSAGES,
  className,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [value, setValue] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [messages.length]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `m${prev.length + 1}`, from: 'trainer', text: trimmed, time: 'сейчас' },
    ]);
    setValue('');
  };

  return (
    <div className={cx('chat', className)}>
      <div className="chat__head">
        <Avatar name={clientName} tone="peach" size="sm" />
        <div className="chat__head-text">
          <div className="chat__title">Чат с клиентом</div>
          <div className="chat__status">
            <i className="dot" />
            {clientName} · онлайн
          </div>
        </div>
        <button type="button" className="icon-btn" aria-label="Открыть профиль клиента" style={{ marginLeft: 'auto', width: 30, height: 30 }}>
          <Icon name="settings" size={15} />
        </button>
      </div>

      <div className="chat__body" ref={bodyRef} aria-label="История сообщений" role="log">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cx('chat__msg', message.from === 'trainer' ? 'chat__msg--me' : 'chat__msg--them')}
          >
            {message.text}
            <span className="chat__time">{message.time}</span>
          </div>
        ))}
      </div>

      <div className="chat__quick">
        {QUICK_REPLIES.map((reply) => (
          <button key={reply} type="button" className="chip" onClick={() => send(reply)}>
            {reply}
          </button>
        ))}
      </div>

      <form
        className="chat__form"
        onSubmit={(event) => {
          event.preventDefault();
          send(value);
        }}
      >
        <input
          className="chat__input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Напишите сообщение…"
          aria-label="Сообщение клиенту"
        />
        <button type="submit" className="chat__send" aria-label="Отправить сообщение">
          <Icon name="send" size={16} />
        </button>
      </form>
    </div>
  );
}
