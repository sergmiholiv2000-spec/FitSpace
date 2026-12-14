import { Avatar } from '../ui/Avatar';
import type { AvatarTone } from '../ui/Avatar';
import { ProgressBar } from '../ui/ProgressBar';

export type ClientCardProps = {
  name: string;
  plan: number;
  tone?: AvatarTone;
  note?: string;
};

export function ClientCard({ name, plan, tone = 'sage', note }: ClientCardProps) {
  return (
    <article className="client-card">
      <div className="client-card__top">
        <Avatar name={name} tone={tone} size="sm" />
        <div className="client-card__top-text">
          <div className="client-card__name">{name}</div>
          <div className="client-card__meta">{note ?? 'План тренировок на неделю'}</div>
        </div>
      </div>
      <div>
        <div className="client-card__label">
          <span>План выполнен на</span>
          <span className="client-card__value">{plan}%</span>
        </div>
        <ProgressBar
          value={plan}
          tone={plan >= 85 ? 'sage' : plan >= 65 ? 'sky' : 'peach'}
          label={`План тренировок: ${plan}%`}
        />
      </div>
    </article>
  );
}
