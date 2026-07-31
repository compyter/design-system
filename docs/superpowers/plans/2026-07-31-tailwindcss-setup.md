# Tailwind CSS 설정 구현 계획

> **에이전트 작업 필수 하위 스킬:** 이 계획을 작업 단위로 구현할 때
> `superpowers:subagent-driven-development`(권장) 또는
> `superpowers:executing-plans`를 사용한다. 진행 상태는 체크박스(`- [ ]`)로
> 관리한다.

**목표:** React, TypeScript, Vite, Storybook 기반 디자인 시스템의 모든 스토리와
컴포넌트에서 Tailwind CSS v4 유틸리티를 사용할 수 있게 한다.

**아키텍처:** Storybook의 `viteFinal` 훅에 공식 `@tailwindcss/vite` 플러그인을
등록한다. `.storybook/preview.ts`가 `src/styles.css`를 전역으로 불러오고,
Vite가 `@import "tailwindcss";`를 처리하여 필요한 Tailwind 스타일을 생성한다.

**기술 스택:** Tailwind CSS v4, `@tailwindcss/vite`, Vite 8, Storybook 10,
React 19, TypeScript

## 전체 제약 조건

- Node.js 20 이상을 지원한다.
- 현재 Vite 8과 Storybook 10 구성을 유지한다.
- Tailwind는 CSS 중심 설정 방식을 사용한다.
- 테마 확장이 필요하기 전까지 JavaScript 설정 파일을 추가하지 않는다.
- 프로젝트 문서는 한글로 작성한다.

---

### 작업 1: Tailwind CSS와 Storybook 통합

**파일:**

- 수정: `package.json`
- 수정: `pnpm-lock.yaml`
- 수정: `.storybook/main.ts`
- 수정: `.storybook/preview.ts`
- 생성: `src/styles.css`
- 수정: `README.md`

**인터페이스:**

- 사용: Storybook `StorybookConfig.viteFinal` 훅과 Vite 플러그인 배열
- 제공: 모든 Storybook 스토리에 적용되는 Tailwind 전역 스타일

- [ ] **1단계: 현재 빌드 기준선 확인**

실행:

```bash
pnpm typecheck
pnpm check
pnpm build-storybook
```

예상 결과: 세 명령이 모두 종료 코드 0으로 끝난다. 기준선이 실패하면 Tailwind
설정과 관계없는 기존 실패인지 먼저 기록한다.

- [ ] **2단계: Tailwind CSS v4 의존성 설치**

실행:

```bash
pnpm add -D tailwindcss@^4 @tailwindcss/vite@^4
```

예상 결과: `package.json`의 `devDependencies`와 `pnpm-lock.yaml`에
`tailwindcss`, `@tailwindcss/vite`가 추가된다.

- [ ] **3단계: Tailwind 플러그인을 등록하기 전 실패 상태 확인**

임시로 다음 내용의 `src/styles.css`를 만들고 `.storybook/preview.ts` 최상단에서
불러온다. 이어서 Tailwind 유틸리티 생성을 확인할 임시
`src/tailwind.setup.stories.tsx`를 만든다.

```css
@import "tailwindcss";
```

```ts
import "../src/styles.css";
```

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "설정/Tailwind 확인",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hidden: Story = {
  render: () => <div className="hidden">Tailwind 확인</div>,
};
```

실행:

```bash
pnpm build-storybook
rg -F ".hidden{" storybook-static/assets/*.css
```

예상 결과: Storybook 빌드는 완료되더라도 두 번째 명령은 Tailwind Vite
플러그인을 아직 등록하지 않았으므로 `.hidden` 유틸리티를 찾지 못해 종료 코드
1로 실패한다.

- [ ] **4단계: Storybook Vite 구성에 Tailwind 플러그인 등록**

`.storybook/main.ts`를 다음 구조로 변경한다.

```ts
import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/react-vite";

const config = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    plugins: [...(viteConfig.plugins ?? []), tailwindcss()],
  }),
} satisfies StorybookConfig;

export default config;
```

- [ ] **5단계: README에 사용법 기록**

`README.md`에 다음 내용을 추가한다.

````markdown
## Tailwind CSS

Tailwind CSS v4가 Storybook의 Vite 빌더에 연결되어 있습니다.
`src/styles.css`는 모든 스토리에 전역으로 적용되며, 컴포넌트와 스토리에서
Tailwind 유틸리티 클래스를 바로 사용할 수 있습니다.

```tsx
<button className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white">
  버튼
</button>
```
````

- [ ] **6단계: 포맷과 전체 검증 실행**

Tailwind 생성 결과를 먼저 확인한다.

```bash
pnpm build-storybook
rg -F ".hidden{" storybook-static/assets/*.css
```

예상 결과: 두 명령이 모두 종료 코드 0으로 끝난다. 확인 후 임시 파일
`src/tailwind.setup.stories.tsx`를 삭제한다.

포맷과 전체 검증을 실행한다.

실행:

```bash
pnpm format
pnpm typecheck
pnpm check
pnpm build-storybook
```

예상 결과: 모든 명령이 종료 코드 0으로 끝나고, `storybook-static/assets` 아래에
Tailwind의 기본 레이어를 포함한 CSS 파일이 생성된다.

- [ ] **7단계: 변경 사항 커밋**

실행:

```bash
git add package.json pnpm-lock.yaml .storybook/main.ts .storybook/preview.ts src/styles.css README.md
git commit -m "chore: configure Tailwind CSS"
```
