import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ChevronDownIcon } from '../../lib/icons';
import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';

const meta = {
  title: '컴포넌트/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '버튼 하나에 여러 명령을 모은다. 값을 하나 고를 때는 Select를 쓴다. 되돌릴 수 없는 명령은 danger로 표시하고 구분선 아래 마지막에 둔다.',
      },
    },
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant='outline'>
          주문 관리
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>주문서 인쇄</DropdownMenuItem>
        <DropdownMenuItem>배송지 변경</DropdownMenuItem>
        <DropdownMenuItem disabled>송장 등록</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant='danger'>주문 삭제</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

const columns = ['주문자', '연락처', '결제 금액', '배송 상태'];

export const CheckboxItems: Story = {
  name: '체크 항목',
  render: function Render(args) {
    const [visible, setVisible] = useState(['주문자', '결제 금액']);

    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger asChild>
          <Button variant='outline'>
            표시할 열
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup label='주문 목록'>
            {columns.map((column) => (
              <DropdownMenuCheckboxItem
                checked={visible.includes(column)}
                key={column}
                onCheckedChange={(checked) =>
                  setVisible((current) =>
                    checked
                      ? [...current, column]
                      : current.filter((item) => item !== column),
                  )
                }
              >
                {column}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setVisible(columns)}>
            모두 표시
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};
