import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Alert } from './alert';

const meta = {
  title: '컴포넌트/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    title: '1월 1일부터 기본 배송비가 3,500원으로 바뀝니다.',
  },
  argTypes: {
    statusLabel: {
      description:
        '상태를 알리는 글자다. 비우면 종류에 따라 안내, 완료, 주의, 오류를 쓴다.',
      control: 'text',
    },
    role: {
      description:
        '기본은 status이고 danger는 하던 일을 끊고 읽는 alert다. 처음부터 화면에 있는 안내라면 note로 바꾼다.',
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['neutral', 'success', 'warning', 'danger'],
    },
  },
  decorators: [
    (Story) => (
      <div className='max-w-xl'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Variants: Story = {
  name: '종류',
  render: () => (
    <div className='grid gap-3'>
      <Alert title='1월 1일부터 기본 배송비가 3,500원으로 바뀝니다.' />
      <Alert title='정산 계좌를 등록했습니다.' variant='success'>
        12월 정산부터 국민은행 계좌로 입금됩니다.
      </Alert>
      <Alert title='재고가 5개 이하인 상품이 3개 있습니다.' variant='warning'>
        품절되면 상품 목록에서 자동으로 숨겨집니다.
      </Alert>
      <Alert title='주문 2건을 불러오지 못했습니다.' variant='danger'>
        택배사 연결이 끊겼습니다. 잠시 뒤에 다시 시도하세요.
      </Alert>
    </div>
  ),
};

export const WithAction: Story = {
  name: '다음 행동',
  args: {
    title: '카드 결제를 완료하지 못했습니다.',
    variant: 'danger',
    children: (
      <>
        <p>카드 유효 기간이 지났습니다. 다른 카드를 등록하세요.</p>
        <Button className='mt-3' size='sm' variant='outline'>
          카드 변경
        </Button>
      </>
    ),
  },
};
