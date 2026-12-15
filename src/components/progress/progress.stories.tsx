import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './progress';

const meta = {
  title: '컴포넌트/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: {
    label: '상품 이미지 올리기',
    value: 40,
  },
  argTypes: {
    value: {
      description: '비우면 끝나는 때를 모르는 작업으로 표시한다.',
      control: { type: 'range', min: 0, max: 100 },
    },
    getValueLabel: {
      description: '값을 나타내는 문구를 만든다. 기본은 백분율이다.',
      control: false,
    },
  },
  decorators: [
    (Story) => (
      <div className='max-w-sm'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const ValueLabel: Story = {
  name: '개수로 표시',
  args: {
    getValueLabel: (value, max) => `${max}개 중 ${value}개`,
    label: '주문 내보내기',
    max: 12,
    value: 3,
  },
};

export const Indeterminate: Story = {
  name: '끝나는 때를 모름',
  args: {
    label: '재고를 맞추는 중',
    value: undefined,
  },
};
