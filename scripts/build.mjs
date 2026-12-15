import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { build } from 'vite';

process.chdir(join(import.meta.dirname, '..'));

const { dependencies, peerDependencies } = JSON.parse(
  readFileSync('package.json', 'utf8'),
);
const external = Object.keys({ ...dependencies, ...peerDependencies }).map(
  (name) => new RegExp(`^${name}(/|$)`),
);

const serverSafePackages = new Set([
  'class-variance-authority',
  'clsx',
  'react',
  'react/jsx-runtime',
  'tailwind-merge',
]);
const clientCode = /\b(?:use[A-Z]|on[A-Z]|createContext\b)/;

// 서버 컴포넌트에서 buttonVariants 같은 함수를 부를 수 있도록, 서버에서 실행해도
// 되는 모듈에는 'use client'를 붙이지 않는다.
const markClientModules = {
  name: 'mark-client-modules',
  generateBundle(_, bundle) {
    const isServerSafe = (id, visited = new Set()) => {
      const chunk = bundle[id];
      if (!chunk) {
        return serverSafePackages.has(id);
      }
      if (visited.has(id)) {
        return true;
      }
      visited.add(id);
      return (
        !clientCode.test(chunk.code) &&
        chunk.imports.every((imported) => isServerSafe(imported, visited))
      );
    };
    for (const chunk of Object.values(bundle)) {
      const isMarked = /^['"]use client['"]/.test(chunk.code);
      if (!chunk.isEntry && !isMarked && !isServerSafe(chunk.fileName)) {
        chunk.code = `'use client';\n${chunk.code}`;
      }
    }
  },
};

async function buildModules() {
  await build({
    configFile: false,
    logLevel: 'warn',
    plugins: [markClientModules],
    build: {
      lib: { entry: 'src/index.ts', formats: ['es'] },
      minify: false,
      target: 'es2022',
      rolldownOptions: {
        external,
        output: {
          entryFileNames: '[name].js',
          preserveModules: true,
          preserveModulesRoot: 'src',
        },
      },
    },
  });
}

// moduleResolution이 nodenext인 앱도 타입을 찾도록 상대 경로에 확장자를 붙인다.
function buildTypes() {
  execFileSync('node_modules/.bin/tsc', ['-p', 'tsconfig.build.json'], {
    stdio: 'inherit',
  });
  const files = readdirSync('dist', { recursive: true })
    .filter((name) => name.endsWith('.d.ts'))
    .map((name) => join('dist', name));
  for (const file of files) {
    const code = readFileSync(file, 'utf8');
    writeFileSync(
      file,
      code.replace(/(?<=['"])\.{1,2}\/[^'"]+(?=['"])/g, (path) =>
        existsSync(join(dirname(file), `${path}.d.ts`))
          ? `${path}.js`
          : `${path}/index.js`,
      ),
    );
  }
}

async function buildStyles() {
  const source = readFileSync('src/styles.css', 'utf8');
  const theme = source.replace(
    '@import "tailwindcss";',
    '@source "./**/*.js";',
  );
  if (theme === source) {
    throw new Error(
      'src/styles.css에서 Tailwind CSS import를 찾지 못했습니다.',
    );
  }
  writeFileSync('dist/theme.css', theme);

  await build({
    base: './',
    configFile: false,
    logLevel: 'warn',
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0,
      emptyOutDir: false,
      rolldownOptions: {
        input: {
          fonts: 'src/fonts.css',
          styles: 'scripts/package-styles.css',
        },
        output: {
          assetFileNames: ({ names: [name] }) =>
            name.endsWith('.css') ? '[name][extname]' : 'fonts/[name][extname]',
        },
      },
    },
  });
  copyFileSync(
    'node_modules/pretendard/dist/LICENSE.txt',
    'dist/fonts/LICENSE.txt',
  );
}

rmSync('dist', { force: true, recursive: true });
await buildModules();
buildTypes();
await buildStyles();
