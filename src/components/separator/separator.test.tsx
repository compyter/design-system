import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Separator } from '.';

describe('Separator', () => {
  it('방향을 알리는 구분선으로 드러나고 ref를 전달한다', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Separator orientation='vertical' ref={ref} />);

    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(ref.current).toBe(separator);
  });

  it('decorative이면 보조 기술에 드러나지 않는다', () => {
    render(<Separator decorative />);

    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });
});
