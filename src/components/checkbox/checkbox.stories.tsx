import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { Checkbox } from './checkbox';

const meta = {
  title: '컴포넌트/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    'aria-label': '알림 받기',
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Checked: Story = {
  name: '선택됨',
  args: {
    defaultChecked: true,
  },
};

export const Indeterminate: Story = {
  name: '일부 선택됨',
  args: {
    defaultChecked: 'indeterminate',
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
    defaultChecked: true,
    disabled: true,
  },
};

export const WithLabel: Story = {
  name: 'label과 함께 사용',
  render: () => (
    <label className='flex items-center gap-2 text-sm text-foreground'>
      <Checkbox />
      알림 받기
    </label>
  ),
};

export const InFormField: Story = {
  name: 'FormField와 함께 사용',
  render: () => (
    <FormField error='약관에 동의하세요.' label='약관 동의' required>
      <Checkbox />
    </FormField>
  ),
};
