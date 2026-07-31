# 핵심 UI 컴포넌트 설계

## 목표

디자인 시스템의 시각적·기술적 기준을 세우는 디자인 토큰과 첫 번째 핵심
컴포넌트인 `Button`, `Input`, `FormField`를 구현한다. 이후 Radix Primitives
기반 복합 컴포넌트가 같은 토큰, variant, 클래스 병합 규칙을 재사용할 수 있게
한다.

## 범위

이번 구현에 포함하는 항목은 다음과 같다.

- light/dark 모드를 지원하는 시맨틱 디자인 토큰
- Tailwind 클래스 병합 유틸리티
- `Button`, `Input`, `FormField`
- 각 컴포넌트와 토큰의 Storybook 스토리
- Storybook 접근성 패널
- Vitest와 Testing Library 기반 컴포넌트 테스트
- 패키지 루트 공개 API

Checkbox, Select, Dialog처럼 상호작용이 복잡한 컴포넌트는 이번 범위에서
제외하고 후속 작업에서 Radix Primitives를 감싸 구현한다.

## 기술 선택

### 스타일 variant

`class-variance-authority`로 variant와 size를 타입 안전하게 정의한다.
`clsx`와 `tailwind-merge`를 조합한 `cn` 유틸리티로 조건부 클래스와 Tailwind
클래스 충돌을 해결한다.

### 접근성 기반

`Button`과 `Input`은 네이티브 HTML 요소를 사용한다. `FormField`는 React
context와 `useId`로 label, description, error를 입력 요소에 자동 연결한다.
복합 위젯이 아니므로 이번 컴포넌트에는 Radix를 사용하지 않는다.

### 테스트

Vitest의 `jsdom` 환경에서 Testing Library를 사용한다. 구현 전에 공개 동작을
검증하는 테스트를 작성하고 실패를 확인한 뒤 최소 구현으로 통과시킨다.
Storybook에는 `@storybook/addon-a11y`를 등록하여 스토리별 접근성 검사를
지원한다.

## 파일 구조

```text
src/
├── components/
│   ├── button/
│   │   ├── button.tsx
│   │   ├── button.test.tsx
│   │   ├── button.stories.tsx
│   │   └── index.ts
│   ├── form-field/
│   │   ├── form-field.tsx
│   │   ├── form-field.test.tsx
│   │   ├── form-field.stories.tsx
│   │   └── index.ts
│   └── input/
│       ├── input.tsx
│       ├── input.test.tsx
│       ├── input.stories.tsx
│       └── index.ts
├── foundations/
│   └── tokens.stories.tsx
├── lib/
│   ├── cn.test.ts
│   └── cn.ts
├── test/
│   └── setup.ts
├── index.ts
└── styles.css
vitest.config.ts
```

각 컴포넌트 폴더는 구현, 테스트, 스토리, 공개 export를 함께 둔다.

## 디자인 토큰

`src/styles.css`에서 실제 색상 값을 CSS custom property로 정의하고 Tailwind
`@theme inline`을 통해 시맨틱 유틸리티로 노출한다.

색상 토큰:

- `background`, `foreground`
- `card`, `card-foreground`
- `primary`, `primary-foreground`
- `secondary`, `secondary-foreground`
- `muted`, `muted-foreground`
- `danger`, `danger-foreground`
- `border`, `input`, `ring`

그 밖에 `radius-sm`, `radius-md`, `radius-lg`, `shadow-sm`, `shadow-md`,
기본 sans-serif font family를 정의한다. `.dark` 클래스가 적용된 조상 아래에서
색상 값만 교체되며 컴포넌트 클래스는 바뀌지 않는다.

## 공개 컴포넌트 API

### Button

`button`의 모든 네이티브 속성과 ref를 전달한다.

```ts
type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};
```

기본 variant는 `primary`, 기본 size는 `md`다. `loading`이면 버튼을 비활성화하고
`aria-busy="true"`를 설정하며, 레이아웃 너비가 변하지 않도록 텍스트와 함께
장식용 spinner를 표시한다.

### Input

`input`의 모든 네이티브 속성과 ref를 전달한다.

```ts
type InputProps = React.ComponentPropsWithoutRef<"input"> & {
  invalid?: boolean;
};
```

`invalid`가 true면 오류 스타일과 `aria-invalid="true"`를 적용한다.
FormField 밖에서는 모든 네이티브 접근성 속성을 그대로 사용한다. FormField
안에서는 label 연결이 끊기지 않도록 context의 입력 ID를 사용하며, 사용자 지정
ID가 필요하면 `FormField id`에 전달한다. `aria-describedby`, `aria-invalid`,
`required`를 Input에 명시하면 해당 값은 context보다 우선한다.

### FormField

```ts
type FormFieldProps = React.ComponentPropsWithoutRef<"div"> & {
  id?: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
};
```

다음 형태로 사용한다.

```tsx
<FormField
  label="이메일"
  description="업무용 이메일을 입력하세요."
  error={errors.email}
  required
>
  <Input type="email" />
</FormField>
```

FormField는 입력 ID, description ID, error ID를 생성한다. description과 error가
동시에 있으면 두 ID를 모두 `aria-describedby`에 연결한다. error가 존재하면
Input을 invalid 상태로 만들고 오류 메시지에 `role="alert"`를 적용한다.

## Storybook

- 토큰: light/dark 색상, radius, shadow 표본
- Button: 모든 variant, 모든 size, loading, disabled
- Input: 기본, placeholder, invalid, disabled
- FormField: label, description, required, error, disabled input 조합

스토리 제목과 설명은 한글로 작성한다.

## 검증 기준

- `cn`이 조건부 클래스와 충돌하는 Tailwind 클래스를 올바르게 병합한다.
- Button이 variant와 size를 적용하고 ref 및 네이티브 속성을 전달한다.
- loading Button은 비활성화되며 `aria-busy` 상태를 노출한다.
- Input이 독립적으로 동작하고 invalid 상태를 접근성 트리에 노출한다.
- FormField가 label, description, error, required 상태를 Input에 연결한다.
- 타입 검사, Vitest, Biome 검사, Storybook 정적 빌드가 모두 통과한다.
