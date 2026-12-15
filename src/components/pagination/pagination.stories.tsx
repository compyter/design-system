import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from './pagination';
import { getPaginationItems } from './pagination-items';

const meta = {
  title: '컴포넌트/Pagination',
  component: Pagination,
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

function ButtonPagination({
  initialPage,
  pageCount,
}: {
  initialPage: number;
  pageCount: number;
}) {
  const [page, setPage] = useState(initialPage);

  return (
    <Pagination>
      <PaginationPrevious
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      />
      {getPaginationItems(page, pageCount).map((item) =>
        typeof item === 'number' ? (
          <PaginationItem
            aria-current={item === page ? 'page' : undefined}
            key={item}
            onClick={() => setPage(item)}
          >
            {item}
          </PaginationItem>
        ) : (
          <PaginationEllipsis key={item} />
        ),
      )}
      <PaginationNext
        disabled={page === pageCount}
        onClick={() => setPage(page + 1)}
      />
    </Pagination>
  );
}

export const Default: Story = {
  name: '기본',
  render: () => <ButtonPagination initialPage={5} pageCount={12} />,
};

export const FewPages: Story = {
  name: '페이지가 적을 때',
  render: () => <ButtonPagination initialPage={1} pageCount={3} />,
};

export const Links: Story = {
  name: '링크로 사용',
  render: () => (
    <Pagination aria-label='주문 목록 페이지'>
      <PaginationPrevious disabled />
      <PaginationItem aria-current='page' asChild>
        <a href='#page-1'>1</a>
      </PaginationItem>
      <PaginationItem asChild>
        <a href='#page-2'>2</a>
      </PaginationItem>
      <PaginationItem asChild>
        <a href='#page-3'>3</a>
      </PaginationItem>
      <PaginationNext asChild>
        <a href='#page-2'>다음</a>
      </PaginationNext>
    </Pagination>
  ),
};
