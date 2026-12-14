import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'Выполнено 80%', tone: 'sage' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sage: Story = {};

export const Peach: Story = { args: { tone: 'peach', children: 'Новая программа' } };

export const Sky: Story = { args: { tone: 'sky', children: 'Цель 2 л' } };

export const Neutral: Story = { args: { tone: 'neutral', children: '4' } };
