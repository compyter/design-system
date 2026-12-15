import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { FormField } from '../form-field';
import { Textarea } from '.';

describe('Textarea', () => {
  it('네이티브 속성과 ref를 전달한다', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea aria-label='소개' maxLength={3} ref={ref} />);

    await user.type(screen.getByRole('textbox', { name: '소개' }), '가나다라');

    expect(ref.current).toHaveValue('가나다');
  });

  it('invalid 상태를 접근성 속성으로 노출한다', () => {
    render(<Textarea aria-label='소개' invalid />);

    expect(screen.getByRole('textbox', { name: '소개' })).toBeInvalid();
  });

  it('FormField의 label, 설명, 오류, 필수 상태에 연결된다', () => {
    render(
      <FormField
        description='200자 이내로 입력하세요.'
        error='소개를 입력하세요.'
        label='소개'
        required
      >
        <Textarea />
      </FormField>,
    );

    const textarea = screen.getByRole('textbox', { name: '소개' });
    expect(textarea).toBeRequired();
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveAccessibleDescription(
      '200자 이내로 입력하세요. 소개를 입력하세요.',
    );
  });
});
