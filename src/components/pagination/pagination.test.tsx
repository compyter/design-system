import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  getPaginationItems,
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '.';

describe('Pagination', () => {
  it('버튼으로 이동하고 현재 페이지를 알린다', async () => {
    const user = userEvent.setup();
    const goTo = vi.fn();
    const submit = vi.fn((event: SubmitEvent) => event.preventDefault());
    const ref = createRef<HTMLButtonElement>();
    render(
      <form onSubmit={(event) => submit(event.nativeEvent as SubmitEvent)}>
        <Pagination>
          <PaginationPrevious disabled onClick={() => goTo(0)} />
          <PaginationItem aria-current='page' ref={ref}>
            1
          </PaginationItem>
          <PaginationItem onClick={() => goTo(2)}>2</PaginationItem>
          <PaginationEllipsis />
          <PaginationNext onClick={() => goTo('next')} />
        </Pagination>
      </form>,
    );

    expect(
      screen.getByRole('navigation', { name: '페이지' }),
    ).toBeInTheDocument();
    const current = screen.getByRole('button', { current: 'page' });
    expect(current).toHaveTextContent('1');
    expect(ref.current).toBe(current);

    await user.click(screen.getByRole('button', { name: '2' }));
    await user.click(screen.getByRole('button', { name: '다음' }));
    await user.click(screen.getByRole('button', { name: '이전' }));

    expect(goTo.mock.calls).toEqual([[2], ['next']]);
    expect(submit).not.toHaveBeenCalled();
  });

  it('asChild로 링크를 쓰고 문구를 바꾼다', () => {
    render(
      <Pagination aria-label='Pages'>
        <PaginationPrevious asChild>
          <a href='?page=1'>Previous</a>
        </PaginationPrevious>
        <PaginationItem aria-current='page' asChild>
          <a href='?page=2'>2</a>
        </PaginationItem>
        <PaginationNext asChild>
          <a href='?page=3'>Next</a>
        </PaginationNext>
      </Pagination>,
    );

    expect(
      screen.getByRole('navigation', { name: 'Pages' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Previous' })).toHaveAttribute(
      'href',
      '?page=1',
    );
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(
      '2',
    );
    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute(
      'href',
      '?page=3',
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('getPaginationItems', () => {
  it.each([
    [1, 1, [1]],
    [3, 7, [1, 2, 3, 4, 5, 6, 7]],
    [1, 12, [1, 2, 3, 4, 5, 'end-ellipsis', 12]],
    [4, 12, [1, 2, 3, 4, 5, 'end-ellipsis', 12]],
    [5, 12, [1, 'start-ellipsis', 4, 5, 6, 'end-ellipsis', 12]],
    [9, 12, [1, 'start-ellipsis', 8, 9, 10, 11, 12]],
    [12, 12, [1, 'start-ellipsis', 8, 9, 10, 11, 12]],
    [4, 8, [1, 2, 3, 4, 5, 'end-ellipsis', 8]],
    [5, 8, [1, 'start-ellipsis', 4, 5, 6, 7, 8]],
  ])('%i/%i 페이지에서 보여줄 항목을 고른다', (page, pageCount, expected) => {
    expect(getPaginationItems(page, pageCount)).toEqual(expected);
  });
});
