import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = join(import.meta.dirname, '..');
const parent = resolve(process.argv[2] ?? tmpdir());
mkdirSync(parent, { recursive: true });
const app = mkdtempSync(join(parent, 'design-system-'));

function run(cwd, ...args) {
  const { status, stderr, stdout } = spawnSync('pnpm', args, {
    cwd,
    encoding: 'utf8',
  });
  assert.equal(status, 0, `pnpm ${args.join(' ')}\n${stdout}${stderr}`);
}

function install() {
  run(root, 'pack', '--pack-destination', app);
  const tarball = readdirSync(app).find((name) => name.endsWith('.tgz'));
  const { devDependencies, name } = JSON.parse(
    readFileSync(join(root, 'package.json'), 'utf8'),
  );
  const pick = (...names) =>
    Object.fromEntries(names.map((key) => [key, devDependencies[key]]));

  cpSync(join(root, 'scripts/consumer'), app, { recursive: true });
  writeFileSync(
    join(app, 'package.json'),
    JSON.stringify({
      name: 'consumer',
      private: true,
      type: 'module',
      dependencies: {
        [name]: `file:./${tarball}`,
        ...pick('react', 'react-dom'),
      },
      devDependencies: {
        ...pick(
          '@tailwindcss/vite',
          '@types/react',
          '@types/react-dom',
          'tailwindcss',
          'typescript',
          'vite',
        ),
        'playwright-core': '^1.66.0',
      },
    }),
  );
  run(app, 'install');
}

function checkTreeShaking() {
  run(app, 'exec', 'vite', 'build', '--mode', 'button');
  const assets = join(app, 'dist/button/assets');
  const code = readdirSync(assets)
    .map((name) => readFileSync(join(assets, name), 'utf8'))
    .join('');
  assert.match(code, /displayName=.Button/);
  assert.doesNotMatch(code, /DialogContent|SelectTrigger|radix/i);
}

const colors = {
  light: {
    card: 'rgb(255, 255, 255)',
    foreground: 'rgb(27, 29, 32)',
    primary: 'rgb(29, 95, 196)',
    selected: 'rgb(233, 240, 251)',
  },
  dark: {
    card: 'rgb(30, 33, 36)',
    foreground: 'rgb(236, 238, 240)',
    primary: 'rgb(120, 169, 245)',
    selected: 'rgb(34, 50, 76)',
  },
};

const styleOf = (locator) =>
  locator.evaluate((element) => {
    const style = getComputedStyle(element);
    const { height, width } = element.getBoundingClientRect();
    return {
      background: style.backgroundColor,
      font: `${style.fontSize} ${style.fontWeight} ${style.fontFamily.split(',')[0]}`,
      radius: style.borderRadius,
      shadow: style.boxShadow !== 'none',
      size: `${width}x${height}`,
    };
  });

async function checkRendering(browser, mode, theme) {
  const page = await browser.newPage({
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    viewport: { height: 480, width: 800 },
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('http://consumer.test/**', (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({
      path: join(app, 'dist', mode, pathname === '/' ? 'index.html' : pathname),
    });
  });
  await page.goto('http://consumer.test/');
  await page.evaluate((isDark) => {
    document.documentElement.classList.toggle('dark', isDark);
  }, theme === 'dark');

  const { card, foreground, primary, selected } = colors[theme];
  const pretendard = '"Pretendard Variable"';

  if (mode === 'tailwind') {
    const notice = await styleOf(page.getByText('Tailwind CSS가 있는 앱'));
    assert.equal(notice.background, foreground);
  }

  const button = await styleOf(page.getByRole('button', { name: '송장 등록' }));
  assert.equal(button.background, primary);
  assert.equal(button.font, `14px 600 ${pretendard}`);
  assert.equal(button.radius, '6px');
  assert.match(button.size, /x36$/);

  await page.getByRole('combobox', { name: '택배사' }).click();
  const list = await styleOf(page.getByRole('listbox'));
  assert.equal(list.background, card);
  assert.equal(list.radius, '8px');
  assert.equal(list.shadow, true);
  const option = await styleOf(
    page.getByRole('option', { name: 'CJ대한통운' }),
  );
  assert.equal(option.background, selected);
  await page.screenshot({ path: join(app, `${mode}-${theme}-select.png`) });
  await page.getByRole('option', { name: '한진택배' }).click();
  await page.getByRole('combobox').filter({ hasText: '한진택배' }).waitFor();

  await page.getByRole('button', { name: '송장 등록' }).click();
  const dialog = await styleOf(page.getByRole('dialog'));
  assert.equal(dialog.background, card);
  assert.equal(dialog.radius, '8px');
  assert.equal(dialog.shadow, true);
  assert.match(dialog.size, /^512x/);
  const title = await styleOf(page.getByRole('heading'));
  assert.equal(title.font, `16px 600 ${pretendard}`);
  await page.screenshot({ path: join(app, `${mode}-${theme}-dialog.png`) });

  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter(({ status }) => status === 'loaded')
      .length;
  });
  assert.ok(fonts > 0, 'Pretendard를 불러오지 못했습니다.');
  assert.deepEqual(errors, []);
  await page.close();
  return { button, dialog, list, option, title };
}

install();
run(app, 'exec', 'tsc');
run(
  app,
  'exec',
  'tsc',
  '--module',
  'nodenext',
  '--moduleResolution',
  'nodenext',
);
checkTreeShaking();
for (const mode of ['plain', 'tailwind']) {
  run(app, 'exec', 'vite', 'build', '--mode', mode);
}

const { chromium } = createRequire(join(app, 'package.json'))(
  'playwright-core',
);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const theme of ['light', 'dark']) {
    assert.deepEqual(
      await checkRendering(browser, 'tailwind', theme),
      await checkRendering(browser, 'plain', theme),
    );
  }
} finally {
  await browser.close();
}
console.log(`통과. 설치한 앱과 화면 캡처: ${app}`);
