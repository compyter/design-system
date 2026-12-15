import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloseIcon } from '../../lib/icons';
import { Button } from '../button';
import { Tooltip } from './tooltip';

const meta = {
  title: '컴포넌트/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '포인터를 올리거나 키보드로 포커스하면 열린다. 터치 화면에서는 열리지 않으므로 없어도 되는 보충 설명만 넣는다. 아이콘 버튼의 이름은 aria-label로, 버튼을 쓸 수 없는 이유는 화면의 글자로 알린다.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className='flex justify-center pt-12'>
        <Story />
      </div>
    ),
  ],
  args: {
    children: <Button variant='outline'>재고 맞추기</Button>,
    content: '마지막으로 3분 전에 맞췄습니다.',
  },
  argTypes: {
    children: {
      description: 'ref와 속성을 전달받는 요소 하나를 넣는다.',
      control: false,
    },
    content: { control: 'text' },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const IconButton: Story = {
  name: '아이콘 버튼',
  args: {
    children: (
      <Button aria-label='필터 지우기' size='icon' variant='outline'>
        <CloseIcon />
      </Button>
    ),
    content: '필터 지우기',
  },
};

export const LongText: Story = {
  name: '긴 설명',
  args: {
    children: <Button variant='outline'>정산 예정 금액</Button>,
    content:
      '구매가 확정된 주문만 더한 금액입니다. 반품 중인 주문은 처리가 끝난 뒤에 반영됩니다.',
    side: 'bottom',
  },
};
