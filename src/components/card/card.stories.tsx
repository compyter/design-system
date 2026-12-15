import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';

const meta = {
  title: '컴포넌트/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='max-w-sm'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle as='h2'>프로 요금제</CardTitle>
        <CardDescription>다음 결제일은 1월 1일입니다.</CardDescription>
      </CardHeader>
      <CardContent>구성원을 10명까지 초대할 수 있습니다.</CardContent>
      <CardFooter>
        <Button>요금제 변경</Button>
        <Button variant='outline'>해지</Button>
      </CardFooter>
    </Card>
  ),
};

export const ContentOnly: Story = {
  name: '본문만 사용',
  render: () => (
    <Card>
      <CardContent>새 알림이 없습니다.</CardContent>
    </Card>
  ),
};
