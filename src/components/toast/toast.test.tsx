import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Button } from '../button';
import {
  type ToastOptions,
  ToastProvider,
  type ToastProviderProps,
  useToast,
} from '.';

function ShowButton(options: ToastOptions) {
  const toast = useToast();

  return <Button onClick={() => toast(options)}>알리기</Button>;
}

function setup(
  options: ToastOptions,
  providerProps?: Omit<ToastProviderProps, 'children'>,
) {
  render(
    <ToastProvider {...providerProps}>
      <ShowButton {...options} />
    </ToastProvider>,
  );
  return {
    show: () => fireEvent.click(screen.getByRole('button', { name: '알리기' })),
    wait: (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms)),
  };
}

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('알림 영역에 나타나고 5초 뒤에 사라진다', async () => {
    const { show, wait } = setup({
      title: '주문을 저장했습니다.',
      description: '주문 번호는 2048입니다.',
    });

    expect(screen.getByRole('region', { name: '알림 (F8)' }))
      .toBeEmptyDOMElement;
    show();

    const toast = screen.getByRole('listitem');
    expect(toast).toHaveTextContent('주문을 저장했습니다.');
    expect(toast).toHaveTextContent('주문 번호는 2048입니다.');

    await wait(4_900);
    expect(screen.getByRole('listitem')).toBeInTheDocument();
    await wait(200);
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it.each([
    ['neutral', 'polite', '알림 송장을 등록했습니다. 3건입니다. 보기'],
    ['success', 'polite', '알림 완료 송장을 등록했습니다. 3건입니다. 보기'],
    ['danger', 'assertive', '알림 오류 송장을 등록했습니다. 3건입니다. 보기'],
  ] as const)(
    '%s은 스크린 리더에 %s로 "%s"라고 알린다',
    async (variant, live, text) => {
      const { show, wait } = setup({
        action: { label: '보기', onClick: () => {} },
        description: '3건입니다.',
        title: '송장을 등록했습니다.',
        variant,
      });

      show();
      await wait(50);

      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-live', live);
      expect(status).toHaveTextContent(text);
    },
  );

  it('오류와 동작이 있는 알림은 10초 동안 남는다', async () => {
    const { show, wait } = setup({
      title: '저장하지 못했습니다.',
      variant: 'danger',
    });

    show();
    await wait(9_900);
    expect(screen.getByRole('listitem')).toBeInTheDocument();
    await wait(200);
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('포인터를 올리면 멈추고 벗어나면 남은 시간만큼 이어 간다', async () => {
    const { show, wait } = setup({ title: '링크를 복사했습니다.' });

    show();
    await wait(3_000);
    const region = screen.getByRole('region');
    fireEvent.pointerMove(screen.getByRole('listitem'));
    await wait(60_000);
    expect(screen.getByRole('listitem')).toBeInTheDocument();

    fireEvent.pointerLeave(region);
    await wait(1_900);
    expect(screen.getByRole('listitem')).toBeInTheDocument();
    await wait(200);
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('F8로 포커스하면 멈추고 Escape로 닫는다', async () => {
    const { show, wait } = setup({ title: '링크를 복사했습니다.' });

    show();
    fireEvent.keyDown(document.body, { code: 'F8' });
    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Tab' });
    const toast = screen.getByRole('listitem');
    expect(toast).toHaveFocus();
    await wait(60_000);
    expect(screen.getByRole('listitem')).toBeInTheDocument();

    fireEvent.keyDown(toast, { key: 'Escape' });
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('동작 버튼을 누르면 실행하고 닫는다', () => {
    const onClick = vi.fn();
    const { show } = setup({
      title: '주문을 보관했습니다.',
      action: { label: '실행 취소', onClick },
    });

    show();
    fireEvent.click(screen.getByRole('button', { name: '실행 취소' }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('가장 최근 알림 세 개만 남긴다', () => {
    function Numbered() {
      const toast = useToast();

      return [1, 2, 3, 4].map((number) => (
        <button
          key={number}
          onClick={() => toast({ title: `${number}번 주문` })}
          type='button'
        >
          {number}
        </button>
      ));
    }
    render(
      <ToastProvider>
        <Numbered />
      </ToastProvider>,
    );

    for (const number of ['1', '2', '3', '4']) {
      fireEvent.click(screen.getByRole('button', { name: number }));
    }

    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent?.trim()),
    ).toEqual(['2번 주문', '3번 주문', '4번 주문']);
  });

  it('labels로 기본 문구를 바꾸고 닫기 버튼으로 닫는다', () => {
    const { show } = setup(
      { title: 'Could not save', variant: 'danger' },
      {
        labels: { close: 'Dismiss', danger: 'Error', region: 'Notifications' },
      },
    );

    show();
    expect(
      screen.getByRole('region', { name: 'Notifications (F8)' }),
    ).toHaveTextContent('Error');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('ToastProvider 밖에서 쓰면 이유를 알린다', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ShowButton title='저장했습니다.' />)).toThrow(
      'ToastProvider',
    );
    vi.restoreAllMocks();
  });
});
