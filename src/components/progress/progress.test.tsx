import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Progress } from '.';

describe('Progress', () => {
  it('이름과 값을 노출하고 화면에도 같은 글자를 보여 준다', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Progress label='상품 이미지 올리기' ref={ref} value={40} />);

    const progress = screen.getByRole('progressbar', {
      name: '상품 이미지 올리기',
    });
    expect(progress).toHaveAttribute('aria-valuenow', '40');
    expect(progress).toHaveAttribute('aria-valuetext', '40%');
    expect(screen.getByText('상품 이미지 올리기')).toBeVisible();
    expect(screen.getByText('40%')).toBeVisible();
    expect(ref.current).toBe(progress);
  });

  it('getValueLabel로 값의 문구를 바꾼다', () => {
    render(
      <Progress
        getValueLabel={(value, max) => `${max}개 중 ${value}개`}
        label='주문 내보내기'
        max={12}
        value={3}
      />,
    );

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuetext',
      '12개 중 3개',
    );
    expect(screen.getByText('12개 중 3개')).toBeVisible();
  });

  it('value가 없으면 이름만 있고 값은 알리지 않는다', () => {
    render(<Progress label='재고를 맞추는 중' />);

    const progress = screen.getByRole('progressbar', {
      name: '재고를 맞추는 중',
    });
    expect(progress).not.toHaveAttribute('aria-valuenow');
    expect(progress).toHaveTextContent(/^재고를 맞추는 중$/);
  });
});
