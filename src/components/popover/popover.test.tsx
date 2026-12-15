import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Button } from '../button';
import { FormField } from '../form-field';
import { Input } from '../input';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '.';

describe('Popover', () => {
  it('제목을 이름으로 쓰고 첫 컨트롤에 포커스하며 Escape로 닫으면 trigger로 돌아간다', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <Popover>
        <PopoverTrigger asChild>
          <Button>금액 조건</Button>
        </PopoverTrigger>
        <PopoverContent ref={ref}>
          <PopoverTitle>결제 금액</PopoverTitle>
          <FormField label='최소 금액'>
            <Input />
          </FormField>
        </PopoverContent>
      </Popover>,
    );

    const trigger = screen.getByRole('button', { name: '금액 조건' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    const popover = screen.getByRole('dialog', { name: '결제 금액' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('textbox', { name: '최소 금액' })).toHaveFocus();
    expect(ref.current).toBe(popover);

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('PopoverClose나 바깥을 누르면 닫힌다', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Popover>
          <PopoverTrigger asChild>
            <Button>도움말</Button>
          </PopoverTrigger>
          <PopoverContent aria-label='정산 도움말'>
            <PopoverClose asChild>
              <Button>확인</Button>
            </PopoverClose>
          </PopoverContent>
        </Popover>
        <p>정산 내역</p>
      </>,
    );

    const trigger = screen.getByRole('button', { name: '도움말' });
    await user.click(trigger);
    expect(
      screen.getByRole('dialog', { name: '정산 도움말' }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '확인' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByText('정산 내역'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
