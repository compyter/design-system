# @hsdud/design-system

React, TypeScript, Storybook 기반의 개인용 디자인 시스템입니다.

## Tailwind CSS

Tailwind CSS v4가 Storybook의 Vite 빌더에 연결되어 있습니다.
`src/styles.css`는 모든 스토리에 전역으로 적용되며, 컴포넌트와 스토리에서
Tailwind 유틸리티 클래스를 바로 사용할 수 있습니다.

```tsx
<button className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white">
  버튼
</button>
```
