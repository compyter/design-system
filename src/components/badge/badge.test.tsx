import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { Badge, type BadgeVariant } from '.';

describe('Badge', () => {
  it('공개 variant 타입을 제공한다', () => {
    expectTypeOf<BadgeVariant>().toEqualTypeOf<
      'primary' | 'secondary' | 'outline' | 'danger'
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

  it('기본 variant는 primary이며 요청한 variant로 바꾼다', () => {
    render(
      <>
        <Badge>기본</Badge>
        <Badge variant='danger'>실패</Badge>
      </>,
    );

    expect(screen.getByText('기본')).toHaveClass('bg-primary');
    expect(screen.getByText('실패')).toHaveClass('bg-danger');
  });
});
