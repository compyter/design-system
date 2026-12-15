import { render, screen, within } from '@testing-library/react';
import { type ComponentPropsWithRef, createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Breadcrumb, BreadcrumbItem } from '.';

function RouterLink({
  to,
  ...props
}: ComponentPropsWithRef<'a'> & { to: string }) {
  return <a {...props} href={`/app${to}`} />;
}

describe('Breadcrumb', () => {
  it('순서가 있는 경로를 보여주고 현재 페이지는 링크가 아니다', () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem href='/'>홈</BreadcrumbItem>
        <BreadcrumbItem href='/orders'>주문</BreadcrumbItem>
        <BreadcrumbItem aria-current='page'>주문 42</BreadcrumbItem>
      </Breadcrumb>,
    );

    const nav = screen.getByRole('navigation', { name: '탐색 경로' });
    expect(
      within(nav)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['홈', '주문', '주문 42']);
    expect(within(nav).getAllByRole('link')).toHaveLength(2);
    expect(screen.getByRole('link', { name: '주문' })).toHaveAttribute(
      'href',
      '/orders',
    );
    expect(screen.getByText('주문 42')).toHaveAttribute('aria-current', 'page');
  });

  it('이름을 바꾸고 라우터 링크와 ref를 연결한다', () => {
    const navRef = createRef<HTMLElement>();
    const linkRef = createRef<HTMLAnchorElement>();
    render(
      <Breadcrumb aria-label='Breadcrumb' ref={navRef}>
        <BreadcrumbItem asChild ref={linkRef}>
          <RouterLink to='/settings'>설정</RouterLink>
        </BreadcrumbItem>
      </Breadcrumb>,
    );

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBe(
      navRef.current,
    );
    const link = screen.getByRole('link', { name: '설정' });
    expect(link).toHaveAttribute('href', '/app/settings');
    expect(linkRef.current).toBe(link);
  });
});
