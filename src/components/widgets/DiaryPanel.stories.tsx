import type { Meta, StoryObj } from '@storybook/react';
import { DiaryPanel } from './DiaryPanel';

const meta = {
  title: 'Widgets/DiaryPanel',
  component: DiaryPanel,
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DiaryPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
