import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '.';

describe('DropdownMenu', () => {
  it('키보드로 열고 비활성 항목을 건너뛰어 실행한 뒤 trigger로 돌아간다', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>주문 관리</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent ref={ref}>
          <DropdownMenuItem>주문서 인쇄</DropdownMenuItem>
          <DropdownMenuItem disabled>송장 등록</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={onDelete} variant='danger'>
            주문 삭제
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: '주문 관리' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');

    await user.tab();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('menu', { name: '주문 관리' })).toBe(ref.current);
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: '주문서 인쇄' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '주문 삭제' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(onDelete).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('체크 항목은 메뉴를 연 채로 여러 개를 바꿀 수 있다', async () => {
    const user = userEvent.setup();

    function Columns() {
      const [hidden, setHidden] = useState<string[]>(['연락처']);

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>표시할 열</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup label='주문 목록'>
              {['주문자', '연락처'].map((column) => (
                <DropdownMenuCheckboxItem
                  checked={!hidden.includes(column)}
                  key={column}
                  onCheckedChange={(checked) =>
                    setHidden((current) =>
                      checked
                        ? current.filter((item) => item !== column)
                        : [...current, column],
                    )
                  }
                >
                  {column}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    render(<Columns />);
    await user.click(screen.getByRole('button', { name: '표시할 열' }));

    expect(screen.getByRole('group', { name: '주문 목록' })).toBeVisible();
    expect(screen.getByText('주문 목록')).toBeVisible();
    const customer = screen.getByRole('menuitemcheckbox', { name: '주문자' });
    const phone = screen.getByRole('menuitemcheckbox', { name: '연락처' });
    expect(customer).toBeChecked();
    expect(phone).not.toBeChecked();

    await user.click(customer);
    await user.click(phone);

    expect(customer).not.toBeChecked();
    expect(phone).toBeChecked();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
