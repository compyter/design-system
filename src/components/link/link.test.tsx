import { render, screen } from '@testing-library/react';
import { type ComponentPropsWithRef, createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Link } from '.';

function RouterLink({
  to,
  ...props
}: ComponentPropsWithRef<'a'> & { to: string }) {
  return <a {...props} href={`/app${to}`} />;
}

describe('Link', () => {
  it('같은 창에서 여는 링크를 만들고 ref를 전달한다', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link href='/orders' ref={ref}>
        주문 목록
      </Link>,
    );

    const link = screen.getByRole('link', { name: '주문 목록' });
    expect(link).toHaveAttribute('href', '/orders');
    expect(link).not.toHaveAttribute('target');
    expect(ref.current).toBe(link);
  });

  it('external은 새 창에서 열고 이름으로 알린다', () => {
    render(
      <>
        <Link external href='https://example.com'>
          배송 조회
        </Link>
        <Link
          external
          externalLabel='opens in a new tab'
          href='https://example.com'
        >
          Track
        </Link>
      </>,
    );

    const link = screen.getByRole('link', {
      name: '배송 조회(새 창에서 열림)',
    });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(
      screen.getByRole('link', { name: 'Track(opens in a new tab)' }),
    ).toBeInTheDocument();
  });

  it('asChild로 라우터 링크에 ref와 새 창 안내를 전달한다', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link asChild external ref={ref}>
        <RouterLink to='/orders'>주문 목록</RouterLink>
      </Link>,
    );

    const link = screen.getByRole('link', {
      name: '주문 목록(새 창에서 열림)',
    });
    expect(link).toHaveAttribute('href', '/app/orders');
    expect(link).toHaveAttribute('target', '_blank');
    expect(ref.current).toBe(link);
  });
});
