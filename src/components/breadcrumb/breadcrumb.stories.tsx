import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentPropsWithoutRef } from 'react';
import { Breadcrumb, BreadcrumbItem } from './breadcrumb';

const meta = {
  title: '컴포넌트/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <BreadcrumbItem href='#home'>홈</BreadcrumbItem>
        <BreadcrumbItem href='#orders'>주문</BreadcrumbItem>
        <BreadcrumbItem aria-current='page'>20261215-0042</BreadcrumbItem>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '기본',
};

export const LongPath: Story = {
  name: '긴 경로',
  render: () => (
    <Breadcrumb className='max-w-80'>
      <BreadcrumbItem href='#home'>홈</BreadcrumbItem>
      <BreadcrumbItem href='#products'>상품 관리</BreadcrumbItem>
      <BreadcrumbItem href='#digital'>컴퓨터와 주변 기기</BreadcrumbItem>
      <BreadcrumbItem href='#keyboards'>키보드</BreadcrumbItem>
      <BreadcrumbItem aria-current='page'>무선 키보드 한글 각인</BreadcrumbItem>
    </Breadcrumb>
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
    <Breadcrumb>
      <BreadcrumbItem asChild>
        <RouterLink to='/settings'>설정</RouterLink>
      </BreadcrumbItem>
      <BreadcrumbItem aria-current='page'>구성원</BreadcrumbItem>
    </Breadcrumb>
  ),
};
