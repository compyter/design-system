import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { ToastProvider, useToast } from './toast';

const meta = {
  title: '컴포넌트/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '앱을 ToastProvider로 한 번 감싸고 useToast가 돌려주는 함수를 부른다. 5초 뒤에 사라지고, 오류이거나 동작이 있으면 10초 동안 남는다. 포인터를 올리거나 포커스하면 멈춘다. 계속 보여야 하는 오류는 Alert로 알린다.',
      },
      story: { height: '280px', inline: false },
    },
  },
  args: {
    children: null,
  },
  argTypes: {
    children: { control: false },
    labels: {
      description: '영역 이름, 닫기 버튼, 상태 글자의 기본 문구를 바꾼다.',
      control: 'object',
    },
  },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function VariantButtons() {
  const toast = useToast();

  return (
    <div className='flex flex-wrap gap-3'>
      <Button
        onClick={() => toast({ title: '링크를 복사했습니다.' })}
        variant='outline'
      >
        링크 복사
      </Button>
      <Button
        onClick={() =>
          toast({
            title: '상품을 등록했습니다.',
            description: '지금부터 스토어에 표시됩니다.',
            variant: 'success',
          })
        }
        variant='outline'
      >
        상품 등록
      </Button>
      <Button
        onClick={() =>
          toast({
            title: '송장을 등록하지 못했습니다.',
            description: '택배사 연결이 끊겼습니다.',
            variant: 'danger',
            action: {
              label: '다시 시도',
              onClick: () =>
                toast({
                  title: '송장 3건을 등록했습니다.',
                  variant: 'success',
                }),
            },
          })
        }
        variant='outline'
      >
        송장 등록
      </Button>
    </div>
  );
}

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <ToastProvider {...args}>
      <VariantButtons />
    </ToastProvider>
  ),
};

function ArchiveButton() {
  const toast = useToast();

  return (
    <Button
      onClick={() =>
        toast({
          title: '주문 3건을 보관했습니다.',
          action: {
            label: '실행 취소',
            onClick: () => toast({ title: '주문 3건을 되돌렸습니다.' }),
          },
        })
      }
      variant='outline'
    >
      주문 보관
    </Button>
  );
}

export const WithAction: Story = {
  name: '동작',
  render: (args) => (
    <ToastProvider {...args}>
      <ArchiveButton />
    </ToastProvider>
  ),
};
