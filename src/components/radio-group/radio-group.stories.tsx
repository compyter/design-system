import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { RadioGroup, RadioGroupItem } from './radio-group';

const meta = {
  title: '컴포넌트/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    'aria-label': '배송 방법',
    defaultValue: 'standard',
    children: (
      <>
        <label className='flex items-center gap-2'>
          <RadioGroupItem value='standard' />
          일반 배송
        </label>
        <label className='flex items-center gap-2'>
          <RadioGroupItem value='dawn' />
          새벽 배송
        </label>
        <label className='flex items-center gap-2'>
          <RadioGroupItem value='pickup' />
          매장 수령
        </label>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Horizontal: Story = {
  name: '가로 배치',
  args: {
    className: 'flex flex-wrap gap-x-5',
  },
};

export const Invalid: Story = {
  name: '오류',
  args: {
    defaultValue: undefined,
    invalid: true,
  },
};

export const Disabled: Story = {
  name: '비활성화',
  args: {
    disabled: true,
  },
};

export const InFormField: Story = {
  name: 'FormField와 함께 사용',
  render: () => (
    <FormField
      description='결제가 끝나면 바꿀 수 없습니다.'
      error='배송 방법을 선택하세요.'
      label='배송 방법'
      required
    >
      <RadioGroup name='delivery'>
        <label className='flex items-start gap-2'>
          <RadioGroupItem className='mt-px' value='standard' />
          <span>
            일반 배송
            <span className='block text-caption text-muted-foreground'>
              2~3일 뒤 도착, 3,000원
            </span>
          </span>
        </label>
        <label className='flex items-start gap-2'>
          <RadioGroupItem className='mt-px' value='dawn' />
          <span>
            새벽 배송
            <span className='block text-caption text-muted-foreground'>
              내일 오전 7시 전 도착, 5,000원
            </span>
          </span>
        </label>
        <label className='flex items-start gap-2 text-muted-foreground'>
          <RadioGroupItem className='mt-px' disabled value='pickup' />
          <span>
            매장 수령
            <span className='block text-caption'>
              가까운 매장에 재고가 없습니다.
            </span>
          </span>
        </label>
      </RadioGroup>
    </FormField>
  ),
};
