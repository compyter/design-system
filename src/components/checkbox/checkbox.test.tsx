import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../form-field';
import { Checkbox } from '.';

describe('Checkbox', () => {
  it('클릭과 Space 키로 선택을 전환하고 ref를 전달한다', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <Checkbox
        aria-label='알림 받기'
        onCheckedChange={onCheckedChange}
        ref={ref}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: '알림 받기' });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.keyboard(' ');
    expect(checkbox).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(ref.current).toBe(checkbox);
  });

  it('indeterminate 상태를 노출하고 클릭하면 선택된다', async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label='전체 선택' defaultChecked='indeterminate' />);

    const checkbox = screen.getByRole('checkbox', { name: '전체 선택' });
    expect(checkbox).toBePartiallyChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('disabled 상태에서는 전환되지 않는다', async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label='알림 받기' disabled />);

    const checkbox = screen.getByRole('checkbox', { name: '알림 받기' });
    await user.click(checkbox);

    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
  });

  it('label로 감싸면 문구를 클릭해 선택하고 form 값으로 제출한다', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label='가입'>
        <label>
          <Checkbox name='terms' value='agreed' />
          약관 동의
        </label>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', { name: '가입' });
    expect(new FormData(form).get('terms')).toBeNull();

    await user.click(screen.getByText('약관 동의'));

    expect(screen.getByRole('checkbox', { name: '약관 동의' })).toBeChecked();
    expect(new FormData(form).get('terms')).toBe('agreed');
  });

  it('FormField의 label, 설명, 오류, 필수 상태에 연결된다', async () => {
    const user = userEvent.setup();
    render(
      <FormField
        description='가입하려면 동의해야 합니다.'
        error='약관에 동의하세요.'
        label='약관 동의'
        required
      >
        <Checkbox />
      </FormField>,
    );

    const checkbox = screen.getByRole('checkbox', { name: '약관 동의' });
    expect(checkbox).toBeRequired();
    expect(checkbox).toBeInvalid();
    expect(checkbox).toHaveAccessibleDescription(
      '가입하려면 동의해야 합니다. 약관에 동의하세요.',
    );

    await user.click(screen.getByText('약관 동의'));
    expect(checkbox).toBeChecked();
  });

  it('FormField 밖에서 invalid와 required 상태를 노출한다', () => {
    render(<Checkbox aria-label='약관 동의' invalid required />);

    const checkbox = screen.getByRole('checkbox', { name: '약관 동의' });
    expect(checkbox).toBeInvalid();
    expect(checkbox).toBeRequired();
  });
});
