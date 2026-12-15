import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '.';

const rows = (
  <>
    <TableHeader>
      <TableRow>
        <TableHead>상품</TableHead>
        <TableHead numeric>재고</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow selected>
        <TableHead scope='row'>무선 키보드</TableHead>
        <TableCell numeric>12</TableCell>
      </TableRow>
      <TableRow selected={false}>
        <TableHead scope='row'>모니터 받침대</TableHead>
        <TableCell numeric>7</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableHead scope='row'>합계</TableHead>
        <TableCell numeric>19</TableCell>
      </TableRow>
    </TableFooter>
  </>
);

function setWidths(content: number, container: number) {
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(content);
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(container);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private notify: () => void) {}
      observe() {
        this.notify();
      }
      disconnect() {}
    },
  );
}

describe('Table', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('caption이 표의 이름이 되고 행과 열의 머리글을 구분한다', () => {
    const ref = createRef<HTMLTableElement>();
    render(
      <Table caption='재고 현황' ref={ref}>
        {rows}
      </Table>,
    );

    const table = screen.getByRole('table', { name: '재고 현황' });
    expect(table).toBe(ref.current);
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((header) => header.textContent),
    ).toEqual(['상품', '재고']);
    expect(
      within(table).getByRole('rowheader', { name: '합계' }),
    ).toBeVisible();
  });

  it('captionHidden이어도 표의 이름은 남는다', () => {
    render(
      <Table caption='재고 현황' captionHidden>
        {rows}
      </Table>,
    );

    expect(screen.getByRole('table', { name: '재고 현황' })).toBeVisible();
  });

  it('선택된 행을 알린다', () => {
    render(<Table caption='재고 현황'>{rows}</Table>);

    expect(screen.getAllByRole('row', { selected: true })).toEqual([
      screen.getByRole('row', { name: '무선 키보드 12' }),
    ]);
  });

  it('표가 넘치면 이름 있는 영역이 되어 키보드로 스크롤할 수 있다', async () => {
    const user = userEvent.setup();
    setWidths(800, 375);
    render(<Table caption='재고 현황'>{rows}</Table>);

    await user.tab();

    expect(screen.getByRole('region', { name: '재고 현황' })).toHaveFocus();
  });

  it('표가 넘치지 않으면 Tab 순서에 끼어들지 않는다', async () => {
    const user = userEvent.setup();
    setWidths(375, 375);
    render(
      <>
        <Table caption='재고 현황'>{rows}</Table>
        <button type='button'>다음</button>
      </>,
    );

    await user.tab();

    expect(screen.getByRole('button', { name: '다음' })).toHaveFocus();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });
});
