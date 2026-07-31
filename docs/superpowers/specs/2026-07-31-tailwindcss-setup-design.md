# Tailwind CSS 설정 설계

## 목표

기존 React, TypeScript, Vite, Storybook 기반 디자인 시스템 프로젝트에
Tailwind CSS v4를 설정하여 모든 스토리에서 Tailwind 유틸리티를 사용할 수
있게 한다.

## 적용 방식

Tailwind CSS v4와 공식 `@tailwindcss/vite` 플러그인을 사용한다. 프로젝트의
기존 Vite 기반 Storybook 빌더와 잘 맞으며 불필요한 PostCSS 설정을 추가하지
않아도 된다.

## 변경 사항

- `tailwindcss`와 `@tailwindcss/vite`를 개발 의존성으로 추가한다.
- Storybook의 `viteFinal` 훅에서 Tailwind Vite 플러그인을 등록한다.
- `@import "tailwindcss";`를 포함한 `src/styles.css`를 추가한다.
- `.storybook/preview.ts`에서 전역 스타일시트를 불러온다.
- `README.md`에 Tailwind 설정과 기본 사용법을 기록한다.

## 처리 흐름

Storybook이 전역 스타일시트를 가져오는 `.storybook/preview.ts`를 로드한다.
Vite는 Tailwind 플러그인으로 해당 스타일시트를 처리하고 프로젝트 소스를
탐색하여 스토리와 컴포넌트에서 사용하는 유틸리티를 생성한다.

## 호환성

현재 프로젝트의 Node 20 이상, Vite 8, Storybook 10 도구 구성을 대상으로 한다.
Tailwind 설정은 CSS 중심 방식을 유지하며 프로젝트별 테마 확장이 필요해지기
전까지 JavaScript 설정 파일은 추가하지 않는다.

## 검증

- TypeScript 타입 검사를 실행한다.
- Biome 검사를 실행한다.
- 정적 Storybook 번들을 빌드하여 Tailwind 스타일시트가 정상적으로 처리되는지
  확인한다.
