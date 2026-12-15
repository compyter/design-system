import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Button } from '../button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from '.';

describe('Dialog', () => {
  it('제목과 설명을 가진 dialog를 열고 Escape로 닫으면 trigger로 포커스를 돌려준다', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>삭제</Button>
        </DialogTrigger>
        <DialogContent ref={ref}>
          <DialogTitle>문서 삭제</DialogTitle>
          <DialogDescription>삭제하면 되돌릴 수 없습니다.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByRole('button', { name: '삭제' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);

    const dialog = screen.getByRole('dialog', { name: '문서 삭제' });
    expect(dialog).toHaveAccessibleDescription('삭제하면 되돌릴 수 없습니다.');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(ref.current).toBe(dialog);

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('닫기 버튼으로 닫는다', async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>공지</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closeLabel로 닫기 버튼의 이름을 바꾼다', () => {
    render(
      <Dialog defaultOpen>
        <DialogContent closeLabel='Close'>
          <DialogTitle>Notice</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '닫기' }),
    ).not.toBeInTheDocument();
  });

  it('본문의 첫 컨트롤에 포커스하고 DialogClose로 닫는다', async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>문서 삭제</DialogTitle>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant='outline'>취소</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    const cancel = screen.getByRole('button', { name: '취소' });
    expect(cancel).toHaveFocus();

    await user.click(cancel);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
