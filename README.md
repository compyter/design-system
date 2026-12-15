# @hsdud/design-system

개인용 React 디자인 시스템입니다.

## 설치

```sh
pnpm install
pnpm pack --pack-destination ../my-app
cd ../my-app && pnpm add ./hsdud-design-system-0.0.0.tgz
```

## 사용

```tsx
import '@hsdud/design-system/fonts.css';
import '@hsdud/design-system/styles.css';
import { Button } from '@hsdud/design-system';
```

Tailwind CSS v4를 쓰는 앱은 `styles.css` 대신 앱의 CSS에서 `theme.css`를 불러옵니다.

```css
@import "tailwindcss";
@import "@hsdud/design-system/fonts.css";
@import "@hsdud/design-system/theme.css";
```

다크 모드는 `<html>`에 `dark` 클래스를 추가하면 켜집니다.

## 개발

```sh
pnpm storybook       # 컴포넌트 보기
pnpm test            # 테스트
pnpm check           # 린트와 포맷
pnpm check:contrast  # 색 대비
pnpm check:package   # 설치 확인
```
