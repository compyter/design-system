import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from './separator';

const meta = {
  title: '컴포넌트/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {
    decorative: {
      description:
        '제목이나 목록이 이미 구역을 나누고 선은 보기 위한 것일 때 지정한다.',
      control: 'boolean',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '가로',
  render: (args) => (
    <div className='grid max-w-sm gap-4'>
      <p>주문 금액 128,000원</p>
      <Separator {...args} />
      <p>배송비 3,000원</p>
    </div>
  ),
};

export const Vertical: Story = {
  name: '세로',
  args: {
    decorative: true,
    orientation: 'vertical',
  },
  render: (args) => (
    <div className='flex gap-3 text-muted-foreground'>
      <span>주문 24건</span>
      <Separator {...args} />
      <span>반품 2건</span>
    </div>
  ),
};
