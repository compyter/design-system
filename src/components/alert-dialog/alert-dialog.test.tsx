import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '.';

function DeleteOrder({ onDelete }: { onDelete?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>주문 삭제</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>주문을 삭제할까요?</AlertDialogTitle>
        <AlertDialogDescription>
          삭제한 주문은 되돌릴 수 없습니다.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant='outline'>취소</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={onDelete} variant='danger'>
              삭제
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe('AlertDialog', () => {
  it('제목과 설명을 알리고 취소에 먼저 포커스하며 버튼은 취소와 실행뿐이다', async () => {
    const user = userEvent.setup();
    render(<DeleteOrder />);

    await user.click(screen.getByRole('button', { name: '주문 삭제' }));

    const dialog = screen.getByRole('alertdialog', {
      name: '주문을 삭제할까요?',
    });
    expect(dialog).toHaveAccessibleDescription(
      '삭제한 주문은 되돌릴 수 없습니다.',
    );
    expect(
      within(dialog)
        .getAllByRole('button')
        .map((button) => button.textContent),
    ).toEqual(['취소', '삭제']);
    expect(screen.getByRole('button', { name: '취소' })).toHaveFocus();
  });

  it('바깥을 눌러도 닫히지 않고 Escape로 닫으면 trigger로 돌아간다', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<DeleteOrder onDelete={onDelete} />);
    const trigger = screen.getByRole('button', { name: '주문 삭제' });
    await user.click(trigger);

    fireEvent.pointerDown(document.body);
    fireEvent.click(document.body);
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it('실행 버튼을 누르면 한 번 실행하고 닫는다', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<DeleteOrder onDelete={onDelete} />);

    await user.click(screen.getByRole('button', { name: '주문 삭제' }));
    await user.click(screen.getByRole('button', { name: '삭제' }));

    expect(onDelete).toHaveBeenCalledOnce();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('내용의 ref를 전달한다', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent ref={ref}>
          <AlertDialogTitle>로그아웃할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            저장하지 않은 내용은 사라집니다.
          </AlertDialogDescription>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(ref.current).toBe(screen.getByRole('alertdialog'));
  });
});
