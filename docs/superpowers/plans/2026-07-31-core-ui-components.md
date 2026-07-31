# 핵심 UI 컴포넌트 구현 계획

> **에이전트 작업 필수 하위 스킬:** 이 계획을 작업 단위로 구현할 때
> `superpowers:subagent-driven-development`(권장) 또는
> `superpowers:executing-plans`를 사용한다. 진행 상태는 체크박스(`- [ ]`)로
> 관리한다.
>
> **완료 기록:** 아래 코드 블록은 승인 당시의 초기 구현안이다. 실행 후 리뷰에서
> 접근성 대비, loading 레이아웃, 공개 타입과 FormField 경계 처리를 보완했으므로
> 최종 동작과 값은 현재 소스 코드 및 테스트를 기준으로 한다.

**목표:** 시맨틱 디자인 토큰과 테스트 가능한 `Button`, `Input`, `FormField`
컴포넌트를 만들고 Storybook과 패키지 공개 API에 연결한다.

**아키텍처:** Tailwind CSS v4의 CSS custom property와 `@theme inline`으로
light/dark 토큰을 제공한다. 컴포넌트 variant는 `class-variance-authority`,
클래스 병합은 `clsx`와 `tailwind-merge`로 관리한다. FormField context가
Input의 label, description, error 연결을 담당한다.

**기술 스택:** React 19, TypeScript, Tailwind CSS v4, Storybook 10,
class-variance-authority, Vitest, Testing Library

## 전체 제약 조건

- Node.js 20 이상을 지원한다.
- 프로젝트 문서와 Storybook 설명은 한글로 작성한다.
- Button과 Input은 네이티브 HTML 요소를 사용한다.
- Checkbox, Select, Dialog 같은 복합 컴포넌트는 이번 범위에서 제외한다.
- 구현 전에 실패하는 테스트를 확인하고 최소 구현으로 통과시킨다.
- light/dark 모드는 같은 시맨틱 클래스와 서로 다른 토큰 값으로 제공한다.

---

### 작업 1: 테스트 환경과 클래스 병합 기반

**파일:**

- 수정: `package.json`
- 수정: `pnpm-lock.yaml`
- 수정: `tsconfig.json`
- 생성: `vitest.config.ts`
- 생성: `src/test/setup.ts`
- 생성: `src/lib/cn.test.ts`
- 생성: `src/lib/cn.ts`

**인터페이스:**

- 사용: `ClassValue` from `clsx`
- 제공: `cn(...inputs: ClassValue[]): string`

- [x] **1단계: 기존 기준선 확인**

실행:

```bash
pnpm typecheck
pnpm check
pnpm build-storybook
```

예상 결과: 세 명령이 모두 종료 코드 0으로 끝난다.

- [x] **2단계: 스타일과 테스트 의존성 설치**

실행:

```bash
pnpm add class-variance-authority clsx tailwind-merge
pnpm add -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

예상 결과: 런타임 의존성 3개와 테스트 개발 의존성이 `package.json`,
`pnpm-lock.yaml`에 추가된다.

- [x] **3단계: Vitest 설정 추가**

`package.json` scripts에 다음 두 항목을 추가한다.

```json
"test": "vitest run",
"test:watch": "vitest"
```

`vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
});
```

`src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

`tsconfig.json`의 `include`에 `vitest.config.ts`를 추가한다.

- [x] **4단계: cn의 실패 테스트 작성**

`src/lib/cn.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("조건에 따라 클래스를 결합한다", () => {
    expect(cn("base", false && "hidden", { active: true })).toBe(
      "base active",
    );
  });

  it("충돌하는 Tailwind 클래스는 마지막 값만 유지한다", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
```

- [x] **5단계: 테스트가 올바른 이유로 실패하는지 확인**

실행:

```bash
pnpm test src/lib/cn.test.ts
```

예상 결과: `./cn` 모듈이 아직 없어 테스트가 실패한다.

- [x] **6단계: cn 최소 구현 작성**

`src/lib/cn.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [x] **7단계: cn 테스트 통과 확인**

실행:

```bash
pnpm test src/lib/cn.test.ts
```

예상 결과: 테스트 2개가 통과한다.

- [x] **8단계: 작업 1 커밋**

```bash
git add package.json pnpm-lock.yaml tsconfig.json vitest.config.ts src/test/setup.ts src/lib/cn.ts src/lib/cn.test.ts
git commit -m "test: configure component test environment"
```

---

### 작업 2: 시맨틱 디자인 토큰과 Storybook 접근성 기반

**파일:**

- 수정: `package.json`
- 수정: `pnpm-lock.yaml`
- 수정: `.storybook/main.ts`
- 수정: `src/styles.css`
- 생성: `src/foundations/tokens.stories.tsx`

**인터페이스:**

- 제공: `bg-background`, `text-foreground`, `bg-primary`,
  `text-primary-foreground`, `border-border`, `ring-ring` 시맨틱 클래스
- 제공: `.dark` 조상 클래스를 통한 dark 토큰

- [x] **1단계: Storybook 접근성 애드온 설치**

```bash
pnpm add -D @storybook/addon-a11y@^10.5.5
```

`.storybook/main.ts`의 addons를 다음과 같이 변경한다.

```ts
addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
```

- [x] **2단계: 토큰을 사용하는 Storybook 스토리 작성**

`src/foundations/tokens.stories.tsx`:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "기반/디자인 토큰",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const swatches = [
  { name: "background", className: "bg-background text-foreground" },
  { name: "card", className: "bg-card text-card-foreground" },
  { name: "primary", className: "bg-primary text-primary-foreground" },
  {
    name: "secondary",
    className: "bg-secondary text-secondary-foreground",
  },
  { name: "muted", className: "bg-muted text-muted-foreground" },
  { name: "danger", className: "bg-danger text-danger-foreground" },
] as const;

function TokenGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "dark" : undefined}>
      <div className="min-h-screen bg-background p-8 text-foreground">
        <h1 className="mb-6 text-2xl font-semibold">시맨틱 색상</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <div
              className={`rounded-lg border border-border p-6 shadow-sm ${swatch.className}`}
              key={swatch.name}
            >
              {swatch.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Light: Story = {
  render: () => <TokenGrid />,
};

export const Dark: Story = {
  render: () => <TokenGrid dark />,
};
```

- [x] **3단계: 토큰 미정의 상태의 실패 확인**

실행:

```bash
pnpm build-storybook
rg -F ".bg-primary{" storybook-static/assets -g "*.css"
```

예상 결과: Storybook 빌드는 끝나지만 `bg-primary` 토큰이 아직 정의되지 않아
두 번째 명령이 종료 코드 1로 실패한다.

- [x] **4단계: light/dark 디자인 토큰 구현**

`src/styles.css`를 다음 구조로 확장한다.

```css
@import "tailwindcss";

:root {
  --ds-background: oklch(1 0 0);
  --ds-foreground: oklch(0.145 0 0);
  --ds-card: oklch(1 0 0);
  --ds-card-foreground: oklch(0.145 0 0);
  --ds-primary: oklch(0.205 0 0);
  --ds-primary-foreground: oklch(0.985 0 0);
  --ds-secondary: oklch(0.97 0 0);
  --ds-secondary-foreground: oklch(0.205 0 0);
  --ds-muted: oklch(0.97 0 0);
  --ds-muted-foreground: oklch(0.556 0 0);
  --ds-danger: oklch(0.577 0.245 27.325);
  --ds-danger-foreground: oklch(0.985 0 0);
  --ds-border: oklch(0.922 0 0);
  --ds-input: oklch(0.922 0 0);
  --ds-ring: oklch(0.708 0 0);
}

.dark {
  --ds-background: oklch(0.145 0 0);
  --ds-foreground: oklch(0.985 0 0);
  --ds-card: oklch(0.205 0 0);
  --ds-card-foreground: oklch(0.985 0 0);
  --ds-primary: oklch(0.922 0 0);
  --ds-primary-foreground: oklch(0.205 0 0);
  --ds-secondary: oklch(0.269 0 0);
  --ds-secondary-foreground: oklch(0.985 0 0);
  --ds-muted: oklch(0.269 0 0);
  --ds-muted-foreground: oklch(0.708 0 0);
  --ds-danger: oklch(0.704 0.191 22.216);
  --ds-danger-foreground: oklch(0.985 0 0);
  --ds-border: oklch(1 0 0 / 15%);
  --ds-input: oklch(1 0 0 / 20%);
  --ds-ring: oklch(0.556 0 0);
}

@theme inline {
  --color-background: var(--ds-background);
  --color-foreground: var(--ds-foreground);
  --color-card: var(--ds-card);
  --color-card-foreground: var(--ds-card-foreground);
  --color-primary: var(--ds-primary);
  --color-primary-foreground: var(--ds-primary-foreground);
  --color-secondary: var(--ds-secondary);
  --color-secondary-foreground: var(--ds-secondary-foreground);
  --color-muted: var(--ds-muted);
  --color-muted-foreground: var(--ds-muted-foreground);
  --color-danger: var(--ds-danger);
  --color-danger-foreground: var(--ds-danger-foreground);
  --color-border: var(--ds-border);
  --color-input: var(--ds-input);
  --color-ring: var(--ds-ring);
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 5%);
  --shadow-md:
    0 4px 6px -1px rgb(0 0 0 / 10%), 0 2px 4px -2px rgb(0 0 0 / 10%);
  --font-sans:
    Inter, Pretendard, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
}
```

- [x] **5단계: 토큰 생성과 Storybook 빌드 확인**

```bash
pnpm build-storybook
rg -F ".bg-primary{" storybook-static/assets -g "*.css"
```

예상 결과: 두 명령이 종료 코드 0으로 끝난다.

- [x] **6단계: 작업 2 커밋**

```bash
git add package.json pnpm-lock.yaml .storybook/main.ts src/styles.css src/foundations/tokens.stories.tsx
git commit -m "feat: add semantic design tokens"
```

---

### 작업 3: Button 컴포넌트

**파일:**

- 생성: `src/components/button/button.test.tsx`
- 생성: `src/components/button/button.tsx`
- 생성: `src/components/button/button.stories.tsx`
- 생성: `src/components/button/index.ts`
- 수정: `src/index.ts`

**인터페이스:**

- 사용: `cn`, `VariantProps<typeof buttonVariants>`
- 제공: `Button`, `ButtonProps`, `buttonVariants`

- [x] **1단계: Button 실패 테스트 작성**

`src/components/button/button.test.tsx`:

```tsx
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("기본 variant와 size를 적용하고 ref를 전달한다", () => {
    const ref = createRef<HTMLButtonElement>();

    render(<Button ref={ref}>저장</Button>);

    expect(screen.getByRole("button", { name: "저장" })).toHaveClass(
      "bg-primary",
      "h-10",
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("요청한 variant와 size를 적용한다", () => {
    render(
      <Button size="sm" variant="danger">
        삭제
      </Button>,
    );

    expect(screen.getByRole("button", { name: "삭제" })).toHaveClass(
      "bg-danger",
      "h-8",
    );
  });

  it("loading 상태에서는 비활성화되고 클릭되지 않는다", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button loading onClick={onClick}>
        저장
      </Button>,
    );

    const button = screen.getByRole("button", { name: "저장" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
```

- [x] **2단계: Button 테스트 실패 확인**

```bash
pnpm test src/components/button/button.test.tsx
```

예상 결과: `./button` 모듈이 아직 없어 실패한다.

- [x] **3단계: Button 최소 구현 작성**

`src/components/button/button.tsx`:

```tsx
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        outline:
          "border border-border bg-background text-foreground shadow-sm hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        danger: "bg-danger text-danger-foreground shadow-sm hover:bg-danger/90",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, children, disabled, loading = false, size, variant, ...props },
    ref,
  ) => (
    <button
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ size, variant }), className)}
      disabled={disabled || loading}
      ref={ref}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  ),
);

Button.displayName = "Button";
```

`src/components/button/index.ts`:

```ts
export { Button, buttonVariants } from "./button";
export type { ButtonProps } from "./button";
```

`src/index.ts`:

```ts
export * from "./components/button";
```

- [x] **4단계: Button 테스트 통과 확인**

```bash
pnpm test src/components/button/button.test.tsx
```

예상 결과: 테스트 3개가 통과한다.

- [x] **5단계: Button Storybook 스토리 작성**

`src/components/button/button.stories.tsx`:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";

const meta = {
  title: "컴포넌트/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "버튼",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
};

export const Variants: Story = {
  name: "Variants",
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

export const Sizes: Story = {
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const Loading: Story = {
  name: "로딩",
  args: {
    children: "저장 중",
    loading: true,
  },
};

export const Disabled: Story = {
  name: "비활성화",
  args: {
    disabled: true,
  },
};
```

- [x] **6단계: Button 검증과 커밋**

```bash
pnpm test src/components/button/button.test.tsx
pnpm typecheck
git add src/components/button src/index.ts
git commit -m "feat: add Button component"
```

---

### 작업 4: Input과 FormField 컴포넌트

**파일:**

- 생성: `src/components/form-field/form-field.tsx`
- 생성: `src/components/form-field/form-field.test.tsx`
- 생성: `src/components/form-field/form-field.stories.tsx`
- 생성: `src/components/form-field/index.ts`
- 생성: `src/components/input/input.tsx`
- 생성: `src/components/input/input.test.tsx`
- 생성: `src/components/input/input.stories.tsx`
- 생성: `src/components/input/index.ts`
- 수정: `src/index.ts`

**인터페이스:**

- 제공: `FormField`, `FormFieldProps`, `useFormFieldContext`
- 제공: `Input`, `InputProps`
- FormField context:
  `{ controlId: string; describedBy?: string; invalid: boolean; required: boolean }`

- [x] **1단계: Input과 FormField 실패 테스트 작성**

`src/components/input/input.test.tsx`:

```tsx
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("네이티브 속성과 ref를 전달한다", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="이름" placeholder="이름" ref={ref} />);

    expect(screen.getByLabelText("이름")).toHaveAttribute("placeholder", "이름");
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("invalid 상태를 스타일과 접근성 속성으로 노출한다", () => {
    render(<Input aria-label="이메일" invalid />);

    expect(screen.getByLabelText("이메일")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("이메일")).toHaveClass("border-danger");
  });
});
```

`src/components/form-field/form-field.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { FormField } from "./form-field";

describe("FormField", () => {
  it("label과 required 상태를 Input에 연결한다", () => {
    render(
      <FormField id="email" label="이메일" required>
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute("id", "email");
    expect(input).toBeRequired();
  });

  it("description과 error를 aria-describedby로 연결한다", () => {
    render(
      <FormField
        description="업무용 이메일을 입력하세요."
        error="올바른 이메일을 입력하세요."
        id="email"
        label="이메일"
      >
        <Input />
      </FormField>,
    );

    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "email-description email-error",
    );
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "올바른 이메일을 입력하세요.",
    );
  });
});
```

- [x] **2단계: Input과 FormField 테스트 실패 확인**

```bash
pnpm test src/components/input/input.test.tsx src/components/form-field/form-field.test.tsx
```

예상 결과: 두 구현 모듈이 아직 없어 실패한다.

- [x] **3단계: FormField context와 UI 구현**

`src/components/form-field/form-field.tsx`:

```tsx
import {
  type ComponentPropsWithoutRef,
  createContext,
  forwardRef,
  type ReactNode,
  useContext,
  useId,
} from "react";
import { cn } from "../../lib/cn";

type FormFieldContextValue = {
  controlId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
};

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

export function useFormFieldContext() {
  return useContext(FormFieldContext);
}

export type FormFieldProps = ComponentPropsWithoutRef<"div"> & {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
};

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      children,
      className,
      description,
      error,
      id,
      label,
      required = false,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const controlId = id ?? `field-${generatedId}`;
    const hasDescription = description !== null && description !== undefined;
    const hasError = error !== null && error !== undefined;
    const descriptionId = hasDescription
      ? `${controlId}-description`
      : undefined;
    const errorId = hasError ? `${controlId}-error` : undefined;
    const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");

    return (
      <FormFieldContext.Provider
        value={{
          controlId,
          describedBy: describedBy || undefined,
          invalid: hasError,
          required,
        }}
      >
        <div className={cn("grid gap-2", className)} ref={ref} {...props}>
          <label
            className="text-sm font-medium leading-none text-foreground"
            htmlFor={controlId}
          >
            {label}
            {required ? (
              <span aria-hidden="true" className="ml-1 text-danger">
                *
              </span>
            ) : null}
          </label>
          {children}
          {hasDescription ? (
            <p
              className="text-sm text-muted-foreground"
              id={descriptionId}
            >
              {description}
            </p>
          ) : null}
          {hasError ? (
            <p className="text-sm text-danger" id={errorId} role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </FormFieldContext.Provider>
    );
  },
);

FormField.displayName = "FormField";
```

- [x] **4단계: Input 구현**

`src/components/input/input.tsx`:

```tsx
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";
import { useFormFieldContext } from "../form-field/form-field";

export type InputProps = ComponentPropsWithoutRef<"input"> & {
  invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      className,
      id,
      invalid,
      required,
      ...props
    },
    ref,
  ) => {
    const field = useFormFieldContext();
    const explicitAriaInvalid =
      ariaInvalid === undefined
        ? undefined
        : ariaInvalid !== false && ariaInvalid !== "false";
    const isInvalid =
      explicitAriaInvalid ?? invalid ?? field?.invalid ?? false;

    return (
      <input
        aria-describedby={ariaDescribedBy ?? field?.describedBy}
        aria-invalid={ariaInvalid ?? (isInvalid || undefined)}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
          isInvalid && "border-danger focus-visible:ring-danger",
          className,
        )}
        id={field?.controlId ?? id}
        ref={ref}
        required={required ?? field?.required}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
```

- [x] **5단계: export 파일 연결**

`src/components/input/index.ts`:

```ts
export { Input } from "./input";
export type { InputProps } from "./input";
```

`src/components/form-field/index.ts`:

```ts
export { FormField } from "./form-field";
export type { FormFieldProps } from "./form-field";
```

`src/index.ts`:

```ts
export * from "./components/button";
export * from "./components/form-field";
export * from "./components/input";
```

- [x] **6단계: Input과 FormField 테스트 통과 확인**

```bash
pnpm test src/components/input/input.test.tsx src/components/form-field/form-field.test.tsx
```

예상 결과: 테스트 4개가 통과한다.

- [x] **7단계: Input과 FormField Storybook 스토리 작성**

`src/components/input/input.stories.tsx`:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "컴포넌트/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    "aria-label": "이름",
    placeholder: "이름을 입력하세요.",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
};

export const Invalid: Story = {
  name: "오류",
  args: {
    defaultValue: "잘못된 값",
    invalid: true,
  },
};

export const Disabled: Story = {
  name: "비활성화",
  args: {
    disabled: true,
  },
};
```

`src/components/form-field/form-field.stories.tsx`:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../input";
import { FormField } from "./form-field";

const meta = {
  title: "컴포넌트/FormField",
  component: FormField,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
  args: {
    label: "이름",
    children: <Input placeholder="이름을 입력하세요." />,
  },
};

export const Description: Story = {
  name: "설명",
  args: {
    label: "이메일",
    description: "업무용 이메일을 입력하세요.",
    children: <Input type="email" />,
  },
};

export const Required: Story = {
  name: "필수",
  args: {
    label: "이메일",
    required: true,
    children: <Input type="email" />,
  },
};

export const Error: Story = {
  name: "오류",
  args: {
    label: "이메일",
    error: "올바른 이메일을 입력하세요.",
    children: <Input defaultValue="invalid" type="email" />,
  },
};

export const Disabled: Story = {
  name: "비활성화",
  args: {
    label: "이름",
    children: <Input disabled value="홍길동" />,
  },
};
```

- [x] **8단계: 작업 4 검증과 커밋**

```bash
pnpm test src/components/input/input.test.tsx src/components/form-field/form-field.test.tsx
pnpm typecheck
git add src/components src/index.ts
git commit -m "feat: add Input and FormField components"
```

---

### 작업 5: 전체 품질 검증

**파일:**

- 수정 가능: 위 작업에서 Biome이 지적한 파일만 최소 수정

**인터페이스:**

- 사용: 작업 1~4의 모든 공개 API
- 제공: 검증된 디자인 시스템 첫 배치

- [x] **1단계: 포맷 적용**

```bash
pnpm format
```

- [x] **2단계: 전체 테스트와 정적 검사 실행**

```bash
pnpm test
pnpm typecheck
pnpm check
pnpm build-storybook
git diff --check
```

예상 결과: 모든 명령이 종료 코드 0으로 끝난다. Storybook 정적 출력에는
토큰, Button, Input, FormField 스토리가 포함된다.

- [x] **3단계: 공개 API 확인**

```bash
rg -n 'Button|Input|FormField' src/index.ts
git status --short
```

예상 결과: 세 컴포넌트가 `src/index.ts`에서 export되고 계획에 포함된 파일만
변경되어 있다.

- [x] **4단계: 검증 중 발생한 최소 수정 커밋**

검증 과정에서 포맷이나 lint 수정이 생겼을 때만 실행한다.

```bash
git add .storybook src package.json pnpm-lock.yaml tsconfig.json vitest.config.ts
git commit -m "chore: verify core UI components"
```
