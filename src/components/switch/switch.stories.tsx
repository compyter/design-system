import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { Switch } from './switch';

const meta = {
  title: '컴포넌트/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    'aria-label': '주문 알림',
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Checked: Story = {
  name: '켜짐',
  args: {
    defaultChecked: true,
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
  render: (args) => (
    <div className='flex gap-4'>
      <Switch {...args} disabled />
      <Switch {...args} defaultChecked disabled />
    </div>
  ),
};

export const WithLabel: Story = {
  name: 'label과 함께 사용',
  render: () => (
    <div className='grid max-w-sm divide-y divide-border'>
      <label className='flex items-center justify-between gap-4 py-3'>
        새 주문 알림
        <Switch defaultChecked />
      </label>
      <label className='flex items-center justify-between gap-4 py-3'>
        재고 부족 알림
        <Switch defaultChecked />
      </label>
      <label className='flex items-center justify-between gap-4 py-3'>
        주간 매출 요약
        <Switch />
      </label>
    </div>
  ),
};

export const InFormField: Story = {
  name: 'FormField와 함께 사용',
  render: () => (
    <FormField
      description='끄면 고객이 상품을 주문할 수 없습니다.'
      label='판매 중'
    >
      <Switch defaultChecked />
    </FormField>
  ),
};
