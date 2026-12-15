# @hsdud/design-system

React, TypeScript, Storybook 기반의 개인용 디자인 시스템입니다.

`pnpm storybook`을 실행하면 모든 컴포넌트를 확인할 수 있습니다.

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

## Tailwind CSS

Tailwind CSS v4가 Storybook의 Vite 빌더에 연결되어 있습니다.
`src/styles.css`는 모든 스토리에 전역으로 적용되며, 컴포넌트와 스토리에서
Tailwind 유틸리티 클래스를 바로 사용할 수 있습니다.

```tsx
<button className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white">
  버튼
</button>
```
