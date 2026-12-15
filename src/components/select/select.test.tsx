import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../form-field';
import { Select, SelectContent, SelectItem, SelectTrigger } from '.';

const options = (
  <SelectContent>
    <SelectItem value='kr'>대한민국</SelectItem>
    <SelectItem disabled value='jp'>
      일본
    </SelectItem>
    <SelectItem value='us'>미국</SelectItem>
  </SelectContent>
);

describe('Select', () => {
  it('키보드로 열고 비활성 항목을 건너뛰어 선택한다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <Select onValueChange={onValueChange}>
        <SelectTrigger
          aria-label='국가'
          placeholder='국가를 선택하세요.'
          ref={ref}
        />
        {options}
      </Select>,
    );

    const trigger = screen.getByRole('combobox', { name: '국가' });
    expect(trigger).toHaveTextContent('국가를 선택하세요.');

    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('option', { name: '대한민국' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    await waitFor(() =>
      expect(screen.getByRole('option', { name: '미국' })).toHaveFocus(),
    );
    await user.keyboard('{Enter}');

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('us');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent('미국');
    expect(trigger).toHaveFocus();
    expect(ref.current).toBe(trigger);
  });

  it('포인터로 항목을 선택한다', async () => {
    const user = userEvent.setup();
    render(
      <Select defaultValue='kr'>
        <SelectTrigger aria-label='국가' />
        {options}
      </Select>,
    );

    const trigger = screen.getByRole('combobox', { name: '국가' });
    expect(trigger).toHaveTextContent('대한민국');

    await user.click(trigger);
    await user.click(screen.getByRole('option', { name: '미국' }));

    expect(trigger).toHaveTextContent('미국');
  });

  it('FormField의 label, 설명, 오류, 필수 상태에 연결된다', () => {
    render(
      <FormField
        description='거주 중인 국가입니다.'
        error='국가를 선택하세요.'
        label='국가'
        required
      >
        <Select>
          <SelectTrigger />
          {options}
        </Select>
      </FormField>,
    );

    const trigger = screen.getByRole('combobox', { name: '국가' });
    expect(trigger).toBeRequired();
    expect(trigger).toBeInvalid();
    expect(trigger).toHaveAccessibleDescription(
      '거주 중인 국가입니다. 국가를 선택하세요.',
    );
  });

  it('Select에 지정한 required가 FormField보다 우선한다', () => {
    render(
      <FormField label='국가' required>
        <Select required={false}>
          <SelectTrigger />
          {options}
        </Select>
      </FormField>,
    );

    expect(screen.getByRole('combobox', { name: '국가' })).not.toBeRequired();
  });

  it('FormField 밖에서 invalid와 disabled 상태를 노출한다', async () => {
    const user = userEvent.setup();
    render(
      <Select disabled>
        <SelectTrigger aria-label='국가' invalid />
        {options}
      </Select>,
    );

    const trigger = screen.getByRole('combobox', { name: '국가' });
    expect(trigger).toBeInvalid();
    expect(trigger).toBeDisabled();

    await user.click(trigger);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
