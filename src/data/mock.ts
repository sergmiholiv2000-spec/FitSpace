import type { AvatarTone } from '../components/ui/Avatar';

export type Client = {
  id: string;
  name: string;
  plan: number;
  tone: AvatarTone;
  note: string;
};

export const CLIENTS: Client[] = [
  { id: 'anna', name: 'Анна В.', plan: 80, tone: 'sage', note: '3 тренировки на неделе' },
  { id: 'maria', name: 'Мария К.', plan: 64, tone: 'peach', note: '2 тренировки на неделе' },
  { id: 'polina', name: 'Полина Р.', plan: 92, tone: 'sky', note: '4 тренировки на неделе' },
  { id: 'gulnara', name: 'Гульнара В.', plan: 48, tone: 'sand', note: '1 тренировка на неделе' },
];

export const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1100&q=80',
  client: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  trainer: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
  studio: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
} as const;
