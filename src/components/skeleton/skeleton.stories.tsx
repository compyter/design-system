import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardHeader } from '../card';
import { Spinner } from '../spinner';
import { Skeleton } from './skeleton';

const meta = {
  title: '컴포넌트/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '불러올 내용의 자리를 잡아 둔다. 보조 기술에는 드러나지 않으므로 불러오는 중이라는 사실은 Spinner의 문구처럼 글자로 따로 알린다.',
      },
    },
  },
  args: {
    className: 'w-60',
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const InCard: Story = {
  name: '카드 안에서 사용',
  render: () => (
    <Card aria-busy='true' className='max-w-sm'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <Skeleton className='h-5 w-32' />
          <Spinner
            className='text-muted-foreground'
            label='주문 정보를 불러오는 중'
            size='sm'
          />
        </div>
        <Skeleton className='w-48' />
      </CardHeader>
      <CardContent className='grid gap-2'>
        <Skeleton />
        <Skeleton />
        <Skeleton className='w-2/3' />
      </CardContent>
    </Card>
  ),
};
