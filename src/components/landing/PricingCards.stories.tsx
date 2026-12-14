import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { PricingCards } from './PricingCards';

const meta = {
  title: 'Landing/PricingCards',
  component: PricingCards,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ width: 980, padding: 24 }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof PricingCards>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreePlans: Story = {};
