import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentPropsWithoutRef } from 'react';
import { Link } from './link';

const meta = {
  title: '컴포넌트/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    children: '주문 상세 보기',
    href: '#order',
  },
  argTypes: {
    external: {
      description: '새 창에서 열고 아이콘과 스크린 리더용 문구로 알린다.',
    },
    asChild: {
      description: '라우터의 링크 컴포넌트를 자식으로 넣어 모양만 입힌다.',
      control: false,
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const External: Story = {
  name: '새 창',
  args: {
    children: '택배사에서 배송 조회',
    external: true,
    href: 'https://example.com/tracking',
  },
};

export const InText: Story = {
  name: '문장 안에서 사용',
  render: () => (
    <p className='max-w-sm'>
      출고한 뒤에는 배송지를 바꿀 수 없습니다. 자세한 내용은{' '}
      <Link href='#delivery'>배송 안내</Link>를 읽거나{' '}
      <Link external href='https://example.com/help'>
        고객센터
      </Link>
      에 문의하세요.
    </p>
  ),
};

function RouterLink({
  to,
  ...props
}: ComponentPropsWithoutRef<'a'> & { to: string }) {
  return <a {...props} href={`#${to}`} />;
}

export const WithRouter: Story = {
  name: '라우터 링크와 함께 사용',
  render: () => (
    <Link asChild>
      <RouterLink to='/orders'>주문 목록으로 돌아가기</RouterLink>
    </Link>
  ),
};
