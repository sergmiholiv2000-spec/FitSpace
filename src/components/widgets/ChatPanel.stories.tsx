import type { Meta, StoryObj } from '@storybook/react';
import { ChatPanel } from './ChatPanel';

const meta = {
  title: 'Widgets/ChatPanel',
  component: ChatPanel,
  decorators: [
    (Story) => (
      <div style={{ width: 330, height: 540, padding: 18, background: '#fffdf8', borderRadius: 22 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChatPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Conversation: Story = {};

export const OtherClient: Story = { args: { clientName: 'Мария К.' } };
