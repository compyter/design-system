import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Button } from '../button';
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
});
