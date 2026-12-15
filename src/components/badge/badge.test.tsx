import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { Badge, type BadgeVariant } from '.';

describe('Badge', () => {
  it('공개 variant 타입을 제공한다', () => {
    expectTypeOf<BadgeVariant>().toEqualTypeOf<
      'primary' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger'
    >();
  });

  it('네이티브 속성과 ref를 전달한다', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} title='검토가 끝난 문서'>
        완료
      </Badge>,
    );

    expect(screen.getByTitle('검토가 끝난 문서')).toHaveTextContent('완료');
    expect(ref.current).toBe(screen.getByText('완료'));
  });

  it('기본 variant는 secondary이며 요청한 variant로 바꾼다', () => {
    render(
      <>
        <Badge>완료</Badge>
        <Badge variant='success'>배송 중</Badge>
        <Badge variant='warning'>결제 대기</Badge>
        <Badge variant='danger'>결제 실패</Badge>
      </>,
    );

    expect(screen.getByText('완료')).toHaveClass('bg-muted');
    expect(screen.getByText('배송 중')).toHaveClass('bg-success-subtle');
    expect(screen.getByText('결제 대기')).toHaveClass('bg-warning-subtle');
    expect(screen.getByText('결제 실패')).toHaveClass('bg-danger-subtle');
  });
});
