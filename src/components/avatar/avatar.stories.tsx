import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './avatar';

const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#b9c2b4" d="M0 0h48v48H0z"/><path fill="#4b3a32" d="M13 22a11 13 0 0 1 22 0v9H13z"/><path fill="#3f5566" d="M6 48a18 13 0 0 1 36 0z"/><path fill="#e3b899" d="M20 29h8v7a4 4 0 0 1-8 0z"/><ellipse cx="24" cy="23" rx="8" ry="10" fill="#edc6a8"/><path fill="#4b3a32" d="M15 21c5 0 10-2 12-6 2 3 4 5 7 6-1-8-5-11-10-11s-9 4-9 11z"/></svg>',
)}`;

const meta = {
  title: '컴포넌트/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: {
    name: '김서연',
  },
  argTypes: {
    name: {
      description:
        '보조 기술이 읽는 이름이다. 사진이 없으면 머리글자를 여기서 만든다.',
    },
    'aria-hidden': {
      description: '옆에 이름이 글자로 있으면 지정해 두 번 읽지 않게 한다.',
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const WithImage: Story = {
  name: '사진',
  args: {
    src: photo,
  },
};

export const Sizes: Story = {
  name: '크기',
  render: () => (
    <div className='grid gap-3'>
      <div className='flex items-center gap-3'>
        <Avatar name='김서연' size='sm' />
        <Avatar name='박도윤' size='md' />
        <Avatar name='Emma Clark' size='lg' />
      </div>
      <div className='flex items-center gap-3'>
        <Avatar name='김서연' size='sm' src={photo} />
        <Avatar name='박도윤' size='md' src={photo} />
        <Avatar name='Emma Clark' size='lg' src={photo} />
      </div>
    </div>
  ),
};

export const WithName: Story = {
  name: '이름과 함께 사용',
  render: () => (
    <div className='flex items-center gap-3'>
      <Avatar aria-hidden name='이하준' />
      <div>
        <p className='text-label'>이하준</p>
        <p className='text-caption text-muted-foreground'>배송 담당</p>
      </div>
    </div>
  ),
};
