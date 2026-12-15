import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './badge';

const meta = {
  title: '컴포넌트/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: '완료',
  },
  argTypes: {
    variant: {
      description:
        '상태에 맞춰 고른다. primary는 지금 선택되었거나 사용 중인 항목에만 쓴다.',
      control: 'select',
      options: [
        'primary',
        'secondary',
        'outline',
        'success',
        'warning',
        'danger',
      ],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Variants: Story = {
  name: '종류',
  render: () => (
    <div className='flex flex-wrap gap-2'>
      <Badge variant='secondary'>완료</Badge>
      <Badge variant='success'>배송 중</Badge>
      <Badge variant='warning'>결제 대기</Badge>
      <Badge variant='danger'>결제 실패</Badge>
      <Badge variant='outline'>임시 저장</Badge>
      <Badge variant='primary'>사용 중</Badge>
    </div>
  ),
};
