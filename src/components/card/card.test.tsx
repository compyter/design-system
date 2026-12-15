import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '.';

describe('Card', () => {
  it('네이티브 속성과 ref를 전달하고 모든 영역의 내용을 표시한다', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Card aria-labelledby='plan' ref={ref} role='group'>
        <CardHeader>
          <CardTitle id='plan'>요금제</CardTitle>
          <CardDescription>현재 사용 중인 요금제입니다.</CardDescription>
        </CardHeader>
        <CardContent>프로</CardContent>
        <CardFooter>
          <a href='/plans'>변경</a>
        </CardFooter>
      </Card>,
    );

    const card = screen.getByRole('group', { name: '요금제' });
    expect(card).toBe(ref.current);
    expect(card).toHaveTextContent(
      '요금제현재 사용 중인 요금제입니다.프로변경',
    );
    expect(screen.getByRole('link', { name: '변경' })).toBeVisible();
  });

  it('제목 수준은 기본 3이며 as로 바꾼다', () => {
    const ref = createRef<HTMLHeadingElement>();
    render(
      <>
        <CardTitle>기본 제목</CardTitle>
        <CardTitle as='h2' ref={ref}>
          상위 제목
        </CardTitle>
      </>,
    );

    expect(
      screen.getByRole('heading', { level: 3, name: '기본 제목' }),
    ).toBeVisible();
    expect(screen.getByRole('heading', { level: 2, name: '상위 제목' })).toBe(
      ref.current,
    );
  });
});
