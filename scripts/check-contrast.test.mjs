import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkContrast } from './check-contrast.mjs';

const css = readFileSync('src/styles.css', 'utf8');

function failuresAfter(search, replacement) {
  const changed = css.replace(search, replacement);
  expect(changed).not.toBe(css);
  return checkContrast(changed)
    .results.filter(({ pass }) => !pass)
    .map(({ color, surface, theme }) => `${theme}: ${color} on ${surface}`);
}

describe('checkContrast', () => {
  it('현재 토큰은 모든 기준을 통과한다', () => {
    const { results, unchecked } = checkContrast(css);

    expect(results.filter(({ pass }) => !pass)).toEqual([]);
    expect(unchecked).toEqual([]);
  });

  it('라이트의 흐린 글자를 찾는다', () => {
    expect(
      failuresAfter(
        '--ds-muted-foreground: #5f656d',
        '--ds-muted-foreground: #9aa0a8',
      ),
    ).toEqual([
      'light: muted-foreground on background',
      'light: muted-foreground on card',
      'light: muted-foreground on muted',
      'light: muted-foreground on selected',
    ]);
  });

  it('다크의 흐린 입력 경계를 찾는다', () => {
    expect(failuresAfter('--ds-input: #7c848d', '--ds-input: #4a5159')).toEqual(
      [
        'dark: input on background',
        'dark: input on card',
        'dark: input on muted',
      ],
    );
  });

  it('ring이 참조하는 primary가 흐리면 포커스도 실패한다', () => {
    expect(
      failuresAfter('--ds-primary: #1d5fc4', '--ds-primary: #a9c4ee'),
    ).toContain('light: ring on background');
  });

  it('검사 목록에 없는 새 색상 토큰을 알린다', () => {
    const changed = css.replace(
      '--color-ring: var(--ds-ring);',
      '--color-ring: var(--ds-ring);\n  --color-accent: var(--ds-accent);',
    );

    expect(checkContrast(changed).unchecked).toEqual(['accent']);
  });
});
