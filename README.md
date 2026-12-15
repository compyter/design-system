# @hsdud/design-system

React, TypeScript, Storybook 기반의 개인용 디자인 시스템입니다.

`pnpm storybook`을 실행하면 모든 컴포넌트를 확인할 수 있습니다.

## 디자인 방향

어느 서비스에 넣어도 내용보다 먼저 눈에 띄지 않게 만듭니다.

- 파랑은 누를 수 있는 것과 선택된 것에만 씁니다.
- 구역은 여백과 한 줄 테두리로 나눕니다. 그림자는 화면 위에 뜨는 요소에만 씁니다.
- 위계는 글자 크기와 굵기로 만듭니다.
- 상태는 색과 글자를 함께 씁니다.

전체 규칙과 색상 값은
[범용 디자인 방향](docs/superpowers/specs/2026-12-15-universal-design-direction.md)에
있습니다. Storybook의 `기반/디자인 토큰`에서 토큰을, `예시/주문 관리`에서
컴포넌트를 조합한 화면을 볼 수 있습니다.

## 스타일 불러오기

앱의 진입점에서 CSS 파일 두 개를 불러옵니다.

```ts
import './src/fonts.css';
import './src/styles.css';
```

`src/styles.css`에는 Tailwind CSS v4와 토큰이 들어 있습니다. 앱의 빌드에도
Tailwind CSS v4가 필요합니다.

`src/fonts.css`는 Pretendard를 불러옵니다. 화면에 나온 글자가 들어 있는 조각만
내려받습니다. 앱에서 이미 Pretendard를 불러오거나 시스템 글꼴을 쓰려면 이 파일을
빼세요.

## 컴포넌트

- 입력: `Input`, `Textarea`, `Checkbox`, `Select`
- 입력 구성: `FormField`
- 동작: `Button`
- 표시: `Card`, `Badge`
- 오버레이: `Dialog`

`Checkbox`, `Select`, `Dialog`는 Radix Primitives를 감싼 컴포넌트입니다.

## 사용 예시

`FormField`는 안에 있는 입력 컴포넌트 하나에 label, 설명, 오류, 필수 상태를
연결합니다. `error`에 값이 있으면 입력 컴포넌트가 오류 상태로 바뀝니다.

```tsx
import {
  Button,
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from './src';

export function InviteForm({ emailError }: { emailError?: string }) {
  return (
    <form className='grid gap-4'>
      <FormField
        description='업무용 이메일을 입력하세요.'
        error={emailError}
        label='이메일'
        required
      >
        <Input name='email' type='email' />
      </FormField>
      <FormField label='역할' required>
        <Select name='role'>
          <SelectTrigger placeholder='역할을 선택하세요.' />
          <SelectContent>
            <SelectItem value='admin'>관리자</SelectItem>
            <SelectItem value='member'>구성원</SelectItem>
          </SelectContent>
        </Select>
      </FormField>
      <Button type='submit'>초대</Button>
    </form>
  );
}
```

입력 컴포넌트의 `id`는 `FormField`가 정합니다. 직접 정하려면 `FormField`에
`id`를 전달합니다.

## 다크 모드

`<html>`에 `dark` 클래스를 추가하면 `src/styles.css`의 색상 토큰이 어두운 값으로
바뀝니다. 컴포넌트의 클래스는 바꾸지 않습니다.

```ts
document.documentElement.classList.toggle('dark', isDark);
```

`Select`와 `Dialog`의 내용은 `<body>`에 렌더링됩니다. `dark` 클래스를 하위 요소에
추가하면 이 내용에는 다크 모드가 적용되지 않습니다.

Storybook에서는 도구 모음의 테마 메뉴로 라이트와 다크를 전환합니다.

## 브랜드에 맞추기

`src/styles.css`를 불러온 뒤에 primary와 selected 계열 토큰을 덮어씁니다. 포커스
색인 `--ds-ring`은 `--ds-primary`를 따라갑니다.

```css
:root {
  --ds-primary: #1b614a;
  --ds-primary-hover: #154e3b;
  --ds-primary-foreground: #ffffff;
  --ds-selected: #e5f0eb;
  --ds-selected-foreground: #14503c;
}

.dark {
  --ds-primary: #7cc7a9;
  --ds-primary-hover: #98d4bc;
  --ds-primary-foreground: #0c2a1f;
  --ds-selected: #213a30;
  --ds-selected-foreground: #a5dec7;
}
```

`pnpm check:contrast`는 `src/styles.css`의 색상 조합을 라이트와 다크에서 모두
검사합니다. 글자가 4.5:1보다 낮거나, 조작 요소의 경계와 포커스가 3:1보다 낮으면
실패합니다. 새 색상 토큰을 추가하면 `scripts/check-contrast.mjs`의 `rules`에도
조합을 추가합니다.

## 토큰으로 화면 만들기

색상은 토큰 클래스로, 글자는 역할 클래스로 지정합니다. `bg-blue-600`처럼 값이
고정된 클래스는 다크 모드와 브랜드 변경을 따라가지 않습니다.

```tsx
<section className='rounded-lg border border-border bg-card p-5'>
  <h2 className='text-heading'>이번 달 정산</h2>
  <p className='text-caption text-muted-foreground'>12월 31일에 입금됩니다.</p>
  <p className='text-title tabular-nums'>1,284,000원</p>
</section>
```
