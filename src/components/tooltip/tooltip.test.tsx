import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu';
import { Tooltip } from '.';

describe('Tooltip', () => {
  it('포커스하면 바로 열려 설명으로 연결되고 Escape로 닫힌다', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content='마지막으로 3분 전에 맞췄습니다.'>
        <Button>재고 맞추기</Button>
      </Tooltip>,
    );

    const button = screen.getByRole('button', { name: '재고 맞추기' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    await user.tab();

    expect(button).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      '마지막으로 3분 전에 맞췄습니다.',
    );
    expect(button).toHaveAccessibleDescription(
      '마지막으로 3분 전에 맞췄습니다.',
    );

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it('포인터를 올리면 열린다', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content='마지막으로 3분 전에 맞췄습니다.'>
        <Button>재고 맞추기</Button>
      </Tooltip>,
    );

    await user.hover(screen.getByRole('button'));

    expect(await screen.findByRole('tooltip')).toBeInTheDocument();
  });

  it('다른 곳으로 포커스를 옮기면 닫힌다', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Tooltip content='결제 내역을 엑셀로 받습니다.'>
          <Button>내려받기</Button>
        </Tooltip>
        <Tooltip content='모든 결제 내역을 봅니다.'>
          <Button>전체 보기</Button>
        </Tooltip>
      </>,
    );

    await user.tab();
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      '결제 내역을 엑셀로 받습니다.',
    );

    await user.tab();
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      '모든 결제 내역을 봅니다.',
    );
  });

  describe('메뉴 버튼에 붙이면', () => {
    function renderMenu() {
      render(
        <DropdownMenu>
          <Tooltip content='인쇄, 보관, 삭제'>
            <DropdownMenuTrigger asChild>
              <Button>주문 관리</Button>
            </DropdownMenuTrigger>
          </Tooltip>
          <DropdownMenuContent>
            <DropdownMenuItem>주문서 인쇄</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>,
      );
      return screen.getByRole('button', { name: '주문 관리' });
    }

    it('마우스로 항목을 골라 메뉴를 닫아도 다시 열리지 않는다', async () => {
      const user = userEvent.setup();
      const button = renderMenu();

      await user.click(button);
      await user.click(screen.getByRole('menuitem', { name: '주문서 인쇄' }));

      await waitFor(() => expect(button).toHaveFocus());
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('키보드로 메뉴를 닫아도 다시 열리지 않고 Tab으로 오면 열린다', async () => {
      const user = userEvent.setup();
      const button = renderMenu();

      await user.tab();
      expect(screen.getByRole('tooltip')).toBeInTheDocument();

      await user.keyboard('{Enter}');
      await screen.findByRole('menu');
      await user.keyboard('{Escape}');

      await waitFor(() => expect(button).toHaveFocus());
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

      await user.tab();
      await user.tab({ shift: true });
      expect(button).toHaveFocus();
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });
});
