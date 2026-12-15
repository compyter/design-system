import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './input';

const meta = {
  title: '컴포넌트/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    'aria-label': '받는 사람',
    placeholder: '받는 사람의 이름',
  },
  decorators: [
    (Story) => (
      <div className='w-80'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Invalid: Story = {
  name: '오류',
  args: {
    'aria-label': '연락처',
    defaultValue: '010-1234',
    invalid: true,
  },
};

export const Disabled: Story = {
  name: '비활성화',
  args: {
    defaultValue: '김서연',
    disabled: true,
  },
};
