import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Alert } from '.';

describe('Alert', () => {
  it.each([
    ['neutral', 'status', '안내'],
    ['success', 'status', '완료'],
    ['warning', 'status', '주의'],
    ['danger', 'alert', '오류'],
  ] as const)(
    '%s은 %s 역할과 상태 글자 %s로 알린다',
    (variant, role, label) => {
      render(<Alert title='정산 계좌를 확인하세요.' variant={variant} />);

      expect(screen.getByRole(role)).toHaveTextContent(
        '정산 계좌를 확인하세요.',
      );
      expect(screen.getByText(label)).toBeVisible();
    },
  );

  it('본문과 ref를 전달하고 상태 글자와 역할을 바꿀 수 있다', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Alert
        ref={ref}
        role='note'
        statusLabel='Warning'
        title='Low stock'
        variant='warning'
      >
        Only 3 items left.
      </Alert>,
    );

    const note = screen.getByRole('note');
    expect(note).toHaveTextContent('Only 3 items left.');
    expect(screen.getByText('Warning')).toBeVisible();
    expect(screen.queryByText('주의')).not.toBeInTheDocument();
    expect(ref.current).toBe(note);
  });
});
