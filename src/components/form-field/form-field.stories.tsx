import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input';
import { FormField } from './form-field';

const meta = {
  title: '컴포넌트/FormField',
  component: FormField,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='w-80'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
  args: {
    label: '이름',
    children: <Input placeholder='이름을 입력하세요.' />,
  },
};

export const Description: Story = {
  name: '설명',
  args: {
    label: '이메일',
    description: '업무용 이메일을 입력하세요.',
    children: <Input type='email' />,
  },
};

export const Required: Story = {
  name: '필수',
  args: {
    label: '이메일',
    required: true,
    children: <Input type='email' />,
  },
};

export const ErrorState: Story = {
  name: '오류',
  args: {
    label: '이메일',
    error: '올바른 이메일을 입력하세요.',
    children: <Input defaultValue='seoyeon.kim@' type='email' />,
  },
};

export const Disabled: Story = {
  name: '비활성화',
  args: {
    label: '이름',
    children: <Input defaultValue='김서연' disabled />,
  },
};
