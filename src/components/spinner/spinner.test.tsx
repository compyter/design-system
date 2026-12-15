import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Spinner } from '.';

describe('Spinner', () => {
  it('상태 영역에 기본 문구를 담고 ref를 전달한다', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} />);

    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('불러오는 중');
    expect(ref.current).toBe(status);
  });

  it('label로 문구를 바꾼다', () => {
    render(<Spinner label='주문을 불러오는 중' />);

    expect(screen.getByRole('status')).toHaveTextContent(
      /^주문을 불러오는 중$/,
    );
  });

  it('aria-hidden이면 보조 기술에 드러나지 않고 문구도 넣지 않는다', () => {
    const { container } = render(<Spinner aria-hidden />);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(container).toHaveTextContent(/^$/);
  });
});
