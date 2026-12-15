import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '.';

const items = (
  <>
    <TabsList aria-label='상품 정보'>
      <TabsTrigger value='description'>상품 설명</TabsTrigger>
      <TabsTrigger disabled value='question'>
        문의
      </TabsTrigger>
      <TabsTrigger value='refund'>교환과 환불</TabsTrigger>
    </TabsList>
    <TabsContent value='description'>무선 키보드입니다.</TabsContent>
    <TabsContent value='question'>문의가 없습니다.</TabsContent>
    <TabsContent value='refund'>7일 안에 신청하세요.</TabsContent>
  </>
);

describe('Tabs', () => {
  it('누른 탭의 패널만 보여주고 패널은 탭 이름을 갖는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(
      <Tabs defaultValue='description' onValueChange={onValueChange} ref={ref}>
        {items}
      </Tabs>,
    );

    expect(screen.getByRole('tablist', { name: '상품 정보' })).toBeVisible();
    expect(screen.getByRole('tabpanel', { name: '상품 설명' })).toBeVisible();

    await user.click(screen.getByRole('tab', { name: '교환과 환불' }));

    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(
      '교환과 환불',
    );
    expect(
      screen.getByRole('tabpanel', { name: '교환과 환불' }),
    ).toHaveTextContent('7일 안에 신청하세요.');
    expect(screen.queryByText('무선 키보드입니다.')).not.toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('refund');
    expect(ref.current).toContainElement(screen.getByRole('tablist'));
  });

  it('화살표로 비활성 탭을 건너뛰고 Tab으로 패널에 들어간다', async () => {
    const user = userEvent.setup();
    render(<Tabs defaultValue='description'>{items}</Tabs>);

    await user.tab();
    expect(screen.getByRole('tab', { name: '상품 설명' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    const refund = screen.getByRole('tab', { name: '교환과 환불' });
    await waitFor(() => expect(refund).toHaveFocus());
    expect(refund).toHaveAttribute('aria-selected', 'true');

    await user.tab();
    expect(screen.getByRole('tabpanel', { name: '교환과 환불' })).toHaveFocus();
  });
});
