import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const surfaceText = [
  'foreground',
  'muted-foreground',
  'danger',
  'success',
  'warning',
  'primary',
  'primary-hover',
];

const rules = [
  {
    kind: '글자',
    min: 4.5,
    on: {
      background: surfaceText,
      card: ['card-foreground', ...surfaceText],
      muted: ['foreground', 'muted-foreground'],
      primary: ['primary-foreground'],
      'primary-hover': ['primary-foreground'],
      selected: ['selected-foreground', 'foreground', 'muted-foreground'],
      secondary: ['secondary-foreground'],
      'secondary-hover': ['secondary-foreground'],
      danger: ['danger-foreground'],
      'danger-hover': ['danger-foreground'],
      'danger-subtle': ['danger', 'foreground'],
      'success-subtle': ['success', 'foreground'],
      'warning-subtle': ['warning', 'foreground'],
    },
  },
  {
    kind: '경계와 포커스',
    min: 3,
    on: {
      background: ['input', 'primary', 'ring'],
      card: ['input', 'primary', 'ring'],
      muted: ['input', 'ring'],
      selected: ['ring'],
    },
  },
];

const pairs = rules.flatMap(({ kind, min, on }) =>
  Object.entries(on).flatMap(([surface, colors]) =>
    colors.map((color) => ({ color, kind, min, surface })),
  ),
);

const decorative = ['border', 'overlay'];
const checked = new Set([
  ...decorative,
  ...pairs.flatMap(({ color, surface }) => [color, surface]),
]);

function readBlock(css, selector) {
  const start = css.indexOf(`\n${selector} {`);
  if (start === -1) {
    throw new Error(`${selector} 블록을 찾을 수 없습니다.`);
  }
  const body = css.slice(start, css.indexOf('\n}', start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.trim(),
    ]),
  );
}

function resolveHex(tokens, name) {
  const value = tokens[`ds-${name}`];
  const reference = value?.match(/^var\(--ds-([\w-]+)\)$/);
  if (reference) {
    return resolveHex(tokens, reference[1]);
  }
  if (!/^#[\da-f]{6}$/i.test(value ?? '')) {
    throw new Error(`--ds-${name}은 #RRGGBB여야 합니다. 현재 값: ${value}`);
  }
  return value;
}

function luminance(hex) {
  const [red, green, blue] = [1, 3, 5].map((index) => {
    const channel = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first, second) {
  const [dark, light] = [luminance(first), luminance(second)].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

export function checkContrast(css) {
  const themes = {
    light: readBlock(css, ':root'),
    dark: readBlock(css, '.dark'),
  };
  const colors = Object.keys(readBlock(css, '@theme inline'))
    .filter((name) => name.startsWith('color-'))
    .map((name) => name.slice('color-'.length));

  return {
    unchecked: colors.filter((name) => !checked.has(name)),
    results: Object.entries(themes).flatMap(([theme, tokens]) =>
      pairs.map((pair) => {
        const ratio = contrast(
          resolveHex(tokens, pair.color),
          resolveHex(tokens, pair.surface),
        );
        return { ...pair, theme, ratio, pass: ratio >= pair.min };
      }),
    ),
  };
}

function main(file) {
  const { results, unchecked } = checkContrast(readFileSync(file, 'utf8'));
  const failures = results.filter(({ pass }) => !pass);

  for (const { color, kind, min, pass, ratio, surface, theme } of results) {
    console.log(
      `${pass ? '통과' : '실패'}  ${theme.padEnd(5)}  ${ratio.toFixed(2).padStart(5)} / ${min}  ${color} on ${surface} (${kind})`,
    );
  }
  for (const name of unchecked) {
    console.log(`실패  ${name} 토큰이 검사 목록에 없습니다.`);
  }
  console.log(
    `${results.length}개 중 ${failures.length}개 실패, 검사하지 않은 토큰 ${unchecked.length}개`,
  );
  process.exitCode = failures.length + unchecked.length > 0 ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv[2] ?? new URL('../src/styles.css', import.meta.url));
}
