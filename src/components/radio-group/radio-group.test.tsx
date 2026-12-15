import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../form-field';
import { RadioGroup, RadioGroupItem } from '.';

const options = (
  <>
    <label>
      <RadioGroupItem value='standard' />
      일반 배송
    </label>
    <label>
      <RadioGroupItem disabled value='dawn' />
      새벽 배송
    </label>
    <label>
      <RadioGroupItem value='pickup' />
      매장 수령
    </label>
  </>
);

describe('RadioGroup', () => {
  it('문구를 클릭해 하나만 선택하고 ref를 전달한다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(
      <RadioGroup
        aria-label='배송 방법'
        defaultValue='standard'
        onValueChange={onValueChange}
        ref={ref}
      >
        {options}
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: '일반 배송' })).toBeChecked();

    await user.click(screen.getByText('매장 수령'));

    expect(screen.getByRole('radio', { name: '매장 수령' })).toBeChecked();
    expect(screen.getByRole('radio', { name: '일반 배송' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('pickup');
    expect(ref.current).toBe(
      screen.getByRole('radiogroup', { name: '배송 방법' }),
    );
  });

  it('Tab은 선택된 항목에 멈추고 화살표는 비활성 항목을 건너뛰어 선택한다', async () => {
    const user = userEvent.setup();
    render(
      <>
        <RadioGroup aria-label='배송 방법' defaultValue='standard'>
          {options}
        </RadioGroup>
        <button type='button'>다음</button>
      </>,
    );

    await user.tab();
    expect(screen.getByRole('radio', { name: '일반 배송' })).toHaveFocus();

    await user.keyboard('{ArrowDown>}');
    const pickup = screen.getByRole('radio', { name: '매장 수령' });
    await waitFor(() => expect(pickup).toHaveFocus());
    await user.keyboard('{/ArrowDown}');
    expect(pickup).toBeChecked();

    await user.tab();
    expect(screen.getByRole('button', { name: '다음' })).toHaveFocus();
  });

  it('선택한 값을 form으로 제출한다', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label='주문'>
        <RadioGroup aria-label='배송 방법' name='delivery'>
          {options}
        </RadioGroup>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', { name: '주문' });
    expect(new FormData(form).get('delivery')).toBeNull();

    await user.click(screen.getByRole('radio', { name: '매장 수령' }));

    expect(new FormData(form).get('delivery')).toBe('pickup');
  });

  it('FormField의 label, 설명, 오류, 필수 상태에 그룹이 연결된다', () => {
    render(
      <FormField
        description='결제가 끝나면 바꿀 수 없습니다.'
        error='배송 방법을 선택하세요.'
        label='배송 방법'
        required
      >
        <RadioGroup>{options}</RadioGroup>
      </FormField>,
    );

    const group = screen.getByRole('radiogroup', { name: '배송 방법' });
    expect(group).toBeRequired();
    expect(group).toBeInvalid();
    expect(group).toHaveAccessibleDescription(
      '결제가 끝나면 바꿀 수 없습니다. 배송 방법을 선택하세요.',
    );
    expect(screen.getByRole('radio', { name: '일반 배송' })).toBeEnabled();
  });

  it('FormField 밖에서 invalid와 disabled 상태를 노출한다', async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup aria-label='배송 방법' disabled invalid>
        {options}
      </RadioGroup>,
    );

    expect(screen.getByRole('radiogroup', { name: '배송 방법' })).toBeInvalid();

    const standard = screen.getByRole('radio', { name: '일반 배송' });
    await user.click(standard);
    expect(standard).toBeDisabled();
    expect(standard).not.toBeChecked();
  });
});
