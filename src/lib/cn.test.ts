import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('조건에 따라 클래스를 결합한다', () => {
    expect(cn('base', false && 'hidden', { active: true })).toBe('base active');
  });

  it('충돌하는 Tailwind 클래스는 마지막 값만 유지한다', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('글자 역할 클래스는 색상과 함께 쓰고 서로는 마지막 값만 유지한다', () => {
    expect(cn('text-title text-foreground', 'text-muted-foreground')).toBe(
      'text-title text-muted-foreground',
    );
    expect(cn('text-body', 'text-title')).toBe('text-title');
    expect(cn('text-sm', 'text-caption')).toBe('text-caption');
  });
});
