import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { Textarea } from './textarea';

const meta = {
  title: '컴포넌트/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    'aria-label': '배송 요청 사항',
    placeholder: '문 앞에 놓아 주세요.',
  },
  decorators: [
    (Story) => (
      <div className='w-80'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Invalid: Story = {
  name: '오류',
  args: {
    defaultValue: '부재 시 연락 주세요. 공동 현관 비밀번호는',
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
    <FormField description='배송 기사에게 전달됩니다.' label='배송 요청 사항'>
      <Textarea />
    </FormField>
  ),
};
