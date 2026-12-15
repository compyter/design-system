import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../form-field';
import { Slider } from '.';

describe('Slider', () => {
  it('키보드로 값을 바꾸고 범위를 벗어나지 않으며 ref를 전달한다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLSpanElement>();
    render(
      <Slider
        aria-label='할인율'
        defaultValue={[20]}
        formatValue={(value) => `${value}%`}
        max={50}
        onValueChange={onValueChange}
        ref={ref}
        step={5}
      />,
    );

    const slider = screen.getByRole('slider', { name: '할인율' });
    expect(slider).toHaveAttribute('aria-valuenow', '20');
    expect(slider).toHaveAttribute('aria-valuetext', '20%');

    await user.tab();
    expect(slider).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '25');
    expect(slider).toHaveAttribute('aria-valuetext', '25%');
    expect(onValueChange).toHaveBeenLastCalledWith([25]);

    await user.keyboard('{End}{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '50');
    expect(ref.current).toContainElement(slider);
  });

  it('값이 없으면 최솟값에서 시작한다', () => {
    render(<Slider aria-label='수량' min={1} />);

    expect(screen.getByRole('slider', { name: '수량' })).toHaveAttribute(
      'aria-valuenow',
      '1',
    );
  });

  it('범위의 두 손잡이는 이름이 다르고 따로 움직인다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label='가격대'
        defaultValue={[20, 80]}
        onValueChange={onValueChange}
        thumbLabels={['최저 가격', '최고 가격']}
      />,
    );

    expect(screen.getByRole('group', { name: '가격대' })).toContainElement(
      screen.getByRole('slider', { name: '최저 가격' }),
    );

    await user.tab();
    await user.tab();
    expect(screen.getByRole('slider', { name: '최고 가격' })).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(onValueChange).toHaveBeenLastCalledWith([20, 79]);
    expect(screen.getByRole('slider', { name: '최저 가격' })).toHaveAttribute(
      'aria-valuenow',
      '20',
    );
  });

  it('손잡이 이름을 정하지 않으면 한글 기본 이름을 쓴다', () => {
    render(<Slider aria-label='가격대' defaultValue={[20, 80]} />);

    expect(screen.getByRole('slider', { name: '최솟값' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: '최댓값' })).toBeInTheDocument();
  });

  it('제어하는 값은 부모가 바꿀 때만 움직인다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Slider aria-label='할인율' onValueChange={onValueChange} value={[10]} />,
    );

    const slider = screen.getByRole('slider', { name: '할인율' });
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([11]);
    expect(slider).toHaveAttribute('aria-valuenow', '10');

    rerender(<Slider aria-label='할인율' value={[11]} />);
    expect(slider).toHaveAttribute('aria-valuenow', '11');
  });

  it('form 값으로 제출하고 초기화하면 처음 값으로 돌아간다', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label='검색'>
        <Slider aria-label='가격대' defaultValue={[20, 80]} name='price' />
        <button type='reset'>초기화</button>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', { name: '검색' });
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(new FormData(form).getAll('price[]')).toEqual(['21', '80']);

    await user.click(screen.getByRole('button', { name: '초기화' }));
    expect(screen.getByRole('slider', { name: '최솟값' })).toHaveAttribute(
      'aria-valuenow',
      '20',
    );
  });

  it('FormField의 label, 설명, 오류를 손잡이에 연결한다', () => {
    render(
      <FormField
        description='상품마다 정할 수 있습니다.'
        error='할인율은 50%까지 정할 수 있습니다.'
        label='할인율'
        required
      >
        <Slider defaultValue={[65]} />
      </FormField>,
    );

    const slider = screen.getByRole('slider', { name: '할인율' });
    expect(slider).toBeInvalid();
    expect(slider).toHaveAccessibleDescription(
      '상품마다 정할 수 있습니다. 할인율은 50%까지 정할 수 있습니다.',
    );
  });

  it('FormField 안의 범위는 label이 그룹 이름이 되고 손잡이마다 설명을 읽는다', () => {
    render(
      <FormField description='배송비는 빼고 계산합니다.' label='가격대'>
        <Slider defaultValue={[20, 80]} />
      </FormField>,
    );

    expect(screen.getByRole('group', { name: '가격대' })).toBeInTheDocument();
    for (const name of ['최솟값', '최댓값']) {
      expect(screen.getByRole('slider', { name })).toHaveAccessibleDescription(
        '배송비는 빼고 계산합니다.',
      );
    }
  });

  it('FormField 밖에서 invalid와 disabled 상태를 노출한다', async () => {
    const user = userEvent.setup();
    render(<Slider aria-label='할인율' defaultValue={[20]} disabled invalid />);

    const slider = screen.getByRole('slider', { name: '할인율' });
    expect(slider).toBeInvalid();
    expect(slider).toHaveAttribute('aria-disabled', 'true');

    await user.tab();
    expect(slider).not.toHaveFocus();
  });
});
