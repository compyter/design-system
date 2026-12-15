import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Button } from '../button';
import { EmptyState } from '.';

describe('EmptyState', () => {
  it('제목과 설명, 다음 행동을 보여 주고 ref를 전달한다', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <EmptyState
        action={<Button>상품 등록</Button>}
        description='상품을 등록하면 여기에서 재고를 볼 수 있습니다.'
        ref={ref}
        title='등록한 상품이 없습니다.'
      />,
    );

    expect(screen.getByText('등록한 상품이 없습니다.')).toBeVisible();
    expect(
      screen.getByText('상품을 등록하면 여기에서 재고를 볼 수 있습니다.'),
    ).toBeVisible();
    expect(ref.current).toContainElement(
      screen.getByRole('button', { name: '상품 등록' }),
    );
  });

  it('제목만으로도 쓸 수 있다', () => {
    const { container } = render(<EmptyState title='새 알림이 없습니다.' />);

    expect(container).toHaveTextContent(/^새 알림이 없습니다\.$/);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
