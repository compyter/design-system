import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../form-field';
import { Switch } from '.';

describe('Switch', () => {
  it('클릭과 Space 키로 켜고 끄며 ref를 전달한다', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <Switch
        aria-label='주문 알림'
        onCheckedChange={onCheckedChange}
        ref={ref}
      />,
    );

    const control = screen.getByRole('switch', { name: '주문 알림' });
    expect(control).not.toBeChecked();

    await user.click(control);
    expect(control).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.keyboard(' ');
    expect(control).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(ref.current).toBe(control);
  });

  it('label로 감싸면 문구를 클릭해 켜고 form 값으로 제출한다', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label='알림 설정'>
        <label>
          <Switch name='order' value='on' />
          주문 알림
        </label>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', {
      name: '알림 설정',
    });
    expect(new FormData(form).get('order')).toBeNull();

    await user.click(screen.getByText('주문 알림'));

    expect(screen.getByRole('switch', { name: '주문 알림' })).toBeChecked();
    expect(new FormData(form).get('order')).toBe('on');
  });

  it('FormField의 label, 설명, 오류, 필수 상태에 연결된다', async () => {
    const user = userEvent.setup();
    render(
      <FormField
        description='끄면 고객이 주문할 수 없습니다.'
        error='판매하려면 먼저 재고를 입력하세요.'
        label='판매 중'
        required
      >
        <Switch />
      </FormField>,
    );

    const control = screen.getByRole('switch', { name: '판매 중' });
    expect(control).toHaveAttribute('aria-required', 'true');
    expect(control).toBeInvalid();
    expect(control).toHaveAccessibleDescription(
      '끄면 고객이 주문할 수 없습니다. 판매하려면 먼저 재고를 입력하세요.',
    );

    await user.click(screen.getByText('판매 중'));
    expect(control).toBeChecked();
  });

  it('FormField 밖에서 invalid와 disabled 상태를 노출한다', async () => {
    const user = userEvent.setup();
    render(<Switch aria-label='주문 알림' disabled invalid />);

    const control = screen.getByRole('switch', { name: '주문 알림' });
    await user.click(control);

    expect(control).toBeInvalid();
    expect(control).toBeDisabled();
    expect(control).not.toBeChecked();
  });
});
