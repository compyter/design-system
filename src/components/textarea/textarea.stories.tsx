import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../form-field';
import { Textarea } from './textarea';

const meta = {
  title: '컴포넌트/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    'aria-label': '소개',
    placeholder: '소개를 입력하세요.',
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
    defaultValue: '잘못된 값',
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
    <FormField description='200자 이내로 입력하세요.' label='소개' required>
      <Textarea />
    </FormField>
  ),
};
