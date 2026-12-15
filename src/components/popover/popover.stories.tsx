import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { FormField } from '../form-field';
import { Input } from '../input';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from './popover';

const meta = {
  title: '컴포넌트/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '화면을 막지 않고 짧은 설정이나 설명을 띄운다. PopoverTitle이 이름이 되고, 제목이 없으면 PopoverContent에 aria-label을 지정한다.',
      },
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant='outline'>금액 조건</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>결제 금액</PopoverTitle>
        <FormField label='최소 금액'>
          <Input inputMode='numeric' />
        </FormField>
        <FormField label='최대 금액'>
          <Input inputMode='numeric' />
        </FormField>
        <div className='flex justify-end gap-2'>
          <PopoverClose asChild>
            <Button variant='outline'>취소</Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button>적용</Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export const TextOnly: Story = {
  name: '설명만 사용',
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant='ghost'>정산일은 어떻게 정해지나요?</Button>
      </PopoverTrigger>
      <PopoverContent aria-label='정산일 안내'>
        <p>
          구매가 확정된 날부터 영업일 기준 3일 뒤에 입금됩니다. 입금일이
          공휴일이면 다음 영업일로 넘어갑니다.
        </p>
      </PopoverContent>
    </Popover>
  ),
};
