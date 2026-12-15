import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloseIcon } from '../../lib/icons';
import { Button } from './button';

const meta = {
  title: '컴포넌트/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: '저장',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      description:
        'icon은 아이콘만 있는 정사각형 버튼이다. aria-label을 함께 지정한다.',
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const Variants: Story = {
  name: '종류',
  render: () => (
    <div className='flex flex-wrap gap-3'>
      <Button variant='primary'>주문 등록</Button>
      <Button variant='secondary'>임시 저장</Button>
      <Button variant='outline'>취소</Button>
      <Button variant='ghost'>더 보기</Button>
      <Button variant='danger'>주문 삭제</Button>
    </div>
  ),
};

export const Sizes: Story = {
  name: '크기',
  render: () => (
    <div className='flex items-center gap-3'>
      <Button size='sm'>적용</Button>
      <Button size='md'>적용</Button>
      <Button size='lg'>적용</Button>
    </div>
  ),
};

export const IconOnly: Story = {
  name: '아이콘',
  render: () => (
    <div className='flex items-center gap-3'>
      <Button aria-label='필터 지우기' size='icon' variant='outline'>
        <CloseIcon />
      </Button>
      <Button aria-label='필터 지우기' size='icon' variant='ghost'>
        <CloseIcon />
      </Button>
      <Button aria-label='필터 지우기' loading size='icon' variant='outline'>
        <CloseIcon />
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  name: '로딩',
  args: {
    children: '저장 중',
    loading: true,
  },
};

export const Disabled: Story = {
  name: '비활성화',
  args: {
    disabled: true,
  },
};
