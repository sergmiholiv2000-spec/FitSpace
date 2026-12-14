import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  args: { name: 'Анна В.', tone: 'sage', size: 'md' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sage: Story = {};

export const Peach: Story = { args: { name: 'Мария К.', tone: 'peach', size: 'lg' } };

export const Sky: Story = { args: { name: 'Полина Р.', tone: 'sky', size: 'lg' } };

export const Sand: Story = { args: { name: 'Гульнара В.', tone: 'sand' } };
