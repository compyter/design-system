import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '.';

const items = (
  <>
    <AccordionItem value='delivery'>
      <AccordionTrigger>배송 기간</AccordionTrigger>
      <AccordionContent>다음 날 도착합니다.</AccordionContent>
    </AccordionItem>
    <AccordionItem disabled value='gift'>
      <AccordionTrigger>선물 포장</AccordionTrigger>
      <AccordionContent>준비 중입니다.</AccordionContent>
    </AccordionItem>
    <AccordionItem value='refund'>
      <AccordionTrigger>환불 기간</AccordionTrigger>
      <AccordionContent>3영업일 걸립니다.</AccordionContent>
    </AccordionItem>
  </>
);

describe('Accordion', () => {
  it('single은 한 번에 하나만 열고 collapsible이면 다시 닫는다', async () => {
    const user = userEvent.setup();
    render(
      <Accordion collapsible type='single'>
        {items}
      </Accordion>,
    );

    const delivery = screen.getByRole('button', { name: '배송 기간' });
    const refund = screen.getByRole('button', { name: '환불 기간' });
    expect(delivery).toHaveAttribute('aria-expanded', 'false');

    await user.click(delivery);
    expect(delivery).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: '배송 기간' })).toHaveTextContent(
      '다음 날 도착합니다.',
    );

    await user.click(refund);
    expect(screen.getByText('3영업일 걸립니다.')).toBeVisible();
    expect(screen.queryByText('다음 날 도착합니다.')).not.toBeInTheDocument();

    await user.click(refund);
    expect(screen.queryByText('3영업일 걸립니다.')).not.toBeInTheDocument();
  });

  it('multiple은 여러 항목을 함께 연다', async () => {
    const user = userEvent.setup();
    render(
      <Accordion defaultValue={['delivery']} type='multiple'>
        {items}
      </Accordion>,
    );

    await user.click(screen.getByRole('button', { name: '환불 기간' }));

    expect(screen.getByText('다음 날 도착합니다.')).toBeVisible();
    expect(screen.getByText('3영업일 걸립니다.')).toBeVisible();
  });

  it('화살표로 비활성 항목을 건너뛰고 Enter로 연다', async () => {
    const user = userEvent.setup();
    render(<Accordion type='multiple'>{items}</Accordion>);

    expect(screen.getByRole('button', { name: '선물 포장' })).toBeDisabled();

    await user.tab();
    expect(screen.getByRole('button', { name: '배송 기간' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: '환불 기간' })).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(screen.getByText('3영업일 걸립니다.')).toBeVisible();
  });

  it('제목 수준은 기본 3이며 headingAs로 바꾸고 ref를 전달한다', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Accordion type='multiple'>
        <AccordionItem value='delivery'>
          <AccordionTrigger>배송 기간</AccordionTrigger>
        </AccordionItem>
        <AccordionItem value='refund'>
          <AccordionTrigger headingAs='h2' ref={ref}>
            환불 기간
          </AccordionTrigger>
        </AccordionItem>
      </Accordion>,
    );

    expect(
      screen.getByRole('heading', { level: 3, name: '배송 기간' }),
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 2, name: '환불 기간' }),
    ).toContainElement(ref.current);
  });
});
