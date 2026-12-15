import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './spinner';

const meta = {
  title: '컴포넌트/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    label: {
      description: '화면에는 보이지 않고 스크린 리더가 읽는 문구다.',
      control: 'text',
    },
    'aria-hidden': {
      description: '옆에 같은 뜻의 글자가 있으면 지정해 두 번 읽지 않게 한다.',
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Sizes: Story = {
  name: '크기',
  render: () => (
    <div className='flex items-center gap-4'>
      <Spinner size='sm' />
      <Spinner size='md' />
    </div>
  ),
};

export const WithText: Story = {
  name: '글자와 함께 사용',
  render: () => (
    <p className='flex items-center gap-2 text-body text-muted-foreground'>
      <Spinner aria-hidden size='sm' />
      배송 조회 결과를 불러오는 중입니다.
    </p>
  ),
};
