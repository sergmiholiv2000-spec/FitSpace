import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Photo } from '../components/ui/Photo';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { PHOTOS } from '../data/mock';
import { cx } from '../lib/cx';

type Role = 'trainer' | 'client';

export function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>('trainer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes('@') || email.trim().length < 5) {
      setError('Введите email — по нему мы узнаем вас в следующий раз.');
      return;
    }
    setError('');
    navigate(role === 'trainer' ? '/dashboard/trainer' : '/dashboard/client');
  };

  return (
    <div className="container">
      <div className="auth">
        <div className="auth__card">
          <h1 className="auth__title">С возвращением</h1>
          <p className="auth__lead">
            Войдите в FitSpace, чтобы продолжить тренировки и не потерять прогресс.
          </p>

          <div className="auth__tabs" role="tablist" aria-label="Роль в FitSpace">
            <button
              type="button"
              role="tab"
              aria-selected={role === 'trainer'}
              className={cx('auth__tab', role === 'trainer' && 'is-active')}
              onClick={() => setRole('trainer')}
            >
              Я тренер
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'client'}
              className={cx('auth__tab', role === 'client' && 'is-active')}
              onClick={() => setRole('client')}
            >
              Я клиент
            </button>
          </div>

          <form className="auth__form" onSubmit={submit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className={cx('input', error && 'input--error')}
                type="email"
                autoComplete="email"
                placeholder="anna@fitspace.ru"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError('');
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'email-error' : undefined}
              />
              {error && (
                <span className="field__error" id="email-error">
                  {error}
                </span>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="password">
                Пароль
              </label>
              <input
                id="password"
                className="input"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="auth__row">
              <label className="auth__check">
                <input type="checkbox" defaultChecked />
                Запомнить меня
              </label>
              <a className="auth__link" href="#reset">
                Забыли пароль?
              </a>
            </div>

            <Button type="submit" block size="lg">
              Войти как {role === 'trainer' ? 'тренер' : 'клиент'}
              <Icon name="arrowRight" size={17} />
            </Button>

            <p className="auth__note">
              Демо-режим: пароль можно не заполнять. После входа откроется кабинет
              выбранной роли с готовыми данными.
            </p>
          </form>

          <p className="auth__row" style={{ marginTop: 20, justifyContent: 'center' }}>
            <span className="muted">Ещё нет аккаунта?</span>
            <Link className="auth__link" to="/pricing">
              Начать бесплатно
            </Link>
          </p>
        </div>

        <div className="auth__visual">
          <Photo
            className="auth__photo"
            src={PHOTOS.trainer}
            alt="Тренер FitSpace на занятии с клиентом"
            position="50% 30%"
            leaf
          >
            <span className="auth__badge">
              <Badge tone="sage">2 400+ тренеров</Badge>
            </span>
            <div className="auth__quote">
              <p>
                «FitSpace заменил мне три таблицы и два чата. Теперь я вижу, кто
                тренировался, а кто пропал — до того, как это станет проблемой».
              </p>
              <div className="auth__quote-author">
                <Avatar name="Анна В." size="sm" />
                <span>Анна В., персональный тренер</span>
              </div>
            </div>
          </Photo>
        </div>
      </div>

      <p style={{ textAlign: 'center', paddingBottom: 12 }}>
        <Link to="/" className={buttonClass('ghost', 'sm')}>
          <Icon name="arrowLeft" size={15} />
          На главную
        </Link>
      </p>
    </div>
  );
}
