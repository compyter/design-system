import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FormField } from '../form-field';
import { Slider } from './slider';

const meta = {
  title: '컴포넌트/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    'aria-label': '알림 음량',
    defaultValue: [60],
  },
  argTypes: {
    defaultValue: {
      description: '값이 하나면 손잡이가 하나, 둘이면 범위를 고른다.',
    },
    formatValue: {
      description: '스크린 리더가 읽을 값에 단위를 붙인다.',
    },
    thumbLabels: {
      description: '범위를 고를 때 두 손잡이의 이름이다.',
    },
  },
  decorators: [
    (Story) => (
      <div className='max-w-80'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

const formatWon = (value: number) => `${value.toLocaleString('ko-KR')}원`;

function PriceRangeField() {
  const [prices, setPrices] = useState([20000, 80000]);

  return (
    <FormField
      description={`${formatWon(prices[0])}부터 ${formatWon(prices[1])}까지`}
      label='가격대'
    >
      <Slider
        formatValue={formatWon}
        max={150000}
        onValueChange={setPrices}
        step={5000}
        thumbLabels={['최저 가격', '최고 가격']}
        value={prices}
      />
    </FormField>
  );
}

function DiscountField() {
  const [discount, setDiscount] = useState([65]);

  return (
    <FormField
      description={`현재 ${discount[0]}%`}
      error={
        discount[0] > 50 ? '할인율은 50%까지 정할 수 있습니다.' : undefined
      }
      label='할인율'
      required
    >
      <Slider
        formatValue={(value) => `${value}%`}
        onValueChange={setDiscount}
        step={5}
        value={discount}
      />
    </FormField>
  );
}

export const Default: Story = {
  name: '기본',
};

export const Range: Story = {
  name: '범위',
  args: {
    'aria-label': '배송 가능 시간',
    defaultValue: [9, 18],
    formatValue: (value) => `${value}시`,
    max: 24,
    thumbLabels: ['시작 시각', '종료 시각'],
  },
};

export const Invalid: Story = {
  name: '오류',
  args: {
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
  render: () => <PriceRangeField />,
};

export const InFormFieldWithError: Story = {
  name: 'FormField 오류',
  render: () => <DiscountField />,
};
