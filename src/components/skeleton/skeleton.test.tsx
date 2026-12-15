import { render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from '.';

describe('Skeleton', () => {
  it('보조 기술에 드러나지 않고 속성과 ref를 전달한다', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Skeleton data-testid='자리 표시' ref={ref} />);

    expect(ref.current).toHaveAttribute('aria-hidden', 'true');
    expect(ref.current).toHaveAttribute('data-testid', '자리 표시');
  });
});
