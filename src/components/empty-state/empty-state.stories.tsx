import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Card } from '../card';
import { EmptyState } from './empty-state';

const meta = {
  title: '컴포넌트/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: {
    title: '등록한 상품이 없습니다.',
    description: '상품을 등록하면 여기에서 재고와 판매량을 볼 수 있습니다.',
    action: <Button>상품 등록</Button>,
  },
  argTypes: {
    action: { control: false },
  },
  decorators: [
    (Story) => (
      <Card className='max-w-2xl py-0'>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const NoResults: Story = {
  name: '검색 결과 없음',
  args: {
    title: '조건에 맞는 주문이 없습니다.',
    description: '기간을 넓히거나 결제 상태를 전체로 바꿔 보세요.',
    action: <Button variant='outline'>조건 지우기</Button>,
  },
};

export const TitleOnly: Story = {
  name: '제목만 사용',
  args: {
    title: '새 알림이 없습니다.',
    description: undefined,
    action: undefined,
  },
};
