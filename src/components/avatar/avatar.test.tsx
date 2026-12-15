import { render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Avatar } from '.';

function stubImage(result: 'load' | 'error') {
  vi.stubGlobal(
    'Image',
    class extends EventTarget {
      complete = false;
      naturalWidth = 0;
      set src(_value: string) {
        queueMicrotask(() => {
          this.complete = true;
          this.naturalWidth = result === 'load' ? 36 : 0;
          this.dispatchEvent(new Event(result));
        });
      }
    },
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('Avatar', () => {
  it.each([
    ['김서연', '서연'],
    ['남궁민수', '민수'],
    ['Jane van Doe', 'JD'],
    ['stripe', 'S'],
    ['마케팅 팀', '마팀'],
  ])('사진이 없으면 %s의 머리글자 %s을 보여 준다', (name, initials) => {
    const ref = createRef<HTMLSpanElement>();
    render(<Avatar name={name} ref={ref} />);

    const avatar = screen.getByRole('img', { name });
    expect(avatar).toHaveTextContent(new RegExp(`^${initials}$`));
    expect(ref.current).toBe(avatar);
  });

  it('사진을 불러오면 머리글자 대신 보여 주고 이름은 그대로 둔다', async () => {
    stubImage('load');
    render(<Avatar name='김서연' src='/members/1.jpg' />);

    const avatar = screen.getByRole('img', { name: '김서연' });
    await waitFor(() => expect(avatar).toHaveTextContent(/^$/));
    expect(avatar.querySelector('img')).toHaveAttribute(
      'src',
      '/members/1.jpg',
    );
  });

  it('사진을 불러오지 못하면 머리글자를 보여 준다', async () => {
    stubImage('error');
    render(<Avatar name='김서연' src='/members/none.jpg' />);

    const avatar = screen.getByRole('img', { name: '김서연' });
    await new Promise((resolve) => setTimeout(resolve));
    expect(avatar).toHaveTextContent(/^서연$/);
    expect(avatar.querySelector('img')).toBeNull();
  });

  it('옆에 이름이 있으면 aria-hidden으로 숨긴다', () => {
    render(
      <p>
        <Avatar aria-hidden name='김서연' /> 김서연
      </p>,
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
