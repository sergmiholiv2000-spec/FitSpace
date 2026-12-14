import { useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { WeightChart } from './WeightChart';
import { WorkoutChecklist } from './WorkoutChecklist';
import { WaterTracker } from './WaterTracker';

export type DiaryPanelProps = {
  trainerName?: string;
};

export function DiaryPanel({ trainerName = 'Анна В.' }: DiaryPanelProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <aside className="diary-aside" aria-label="Дневник клиента">
      <div className="diary">
        <div className="diary__head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 28, height: 28 }}
              onClick={() => setCollapsed((value) => !value)}
              aria-expanded={!collapsed}
              aria-controls="diary-body"
              aria-label={collapsed ? 'Развернуть дневник' : 'Свернуть дневник'}
            >
              <Icon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={14} />
            </button>
            <span className="diary__title">Дневник клиента</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 28, height: 28 }}
            title="Данные обновляются после каждой тренировки"
            aria-label="О дневнике"
          >
            <Icon name="info" size={14} />
          </button>
        </div>

        <div id="diary-body" hidden={collapsed} className="stack" style={{ gap: 14 }}>
          <section className="diary__block">
            <div className="diary__block-head">
              <span className="diary__block-title">Моя тренировка на сегодня</span>
              <span className="diary__block-sub">5 упражнений</span>
            </div>
            <WorkoutChecklist />
          </section>

          <section className="diary__block">
            <div className="diary__block-head">
              <span className="diary__block-title">График веса и объёмов</span>
              <span className="diary__block-sub">за месяц</span>
            </div>
            <WeightChart />
          </section>

          <section className="diary__block">
            <div className="diary__block-head">
              <span className="diary__block-title">Трекер выпитой воды</span>
              <span className="diary__block-sub">цель 2 л</span>
            </div>
            <WaterTracker />
          </section>

          <Button
            block
            onClick={() => setSent(true)}
            disabled={sent}
            aria-live="polite"
          >
            <Icon name={sent ? 'check' : 'message'} size={16} />
            {sent ? 'Запрос отправлен' : 'Связаться с тренером'}
          </Button>

          {sent && (
            <p role="status" className="diary__sent">
              {trainerName} получила ваш запрос и ответит в чате сегодня.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
