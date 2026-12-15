import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';

const meta = {
  title: '컴포넌트/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '되돌릴 수 없는 일을 하기 전에 한 번 더 묻는다. 바깥을 눌러도 닫히지 않고 취소에 먼저 포커스한다. 제목에는 물음을, 실행 버튼에는 확인 대신 일어날 일을 쓴다.',
      },
    },
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger asChild>
        <Button variant='danger'>스토어 삭제</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>스토어를 삭제할까요?</AlertDialogTitle>
        <AlertDialogDescription>
          상품 128개와 주문 내역이 모두 사라지며 되돌릴 수 없습니다.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant='outline'>취소</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant='danger'>스토어 삭제</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};
