# Tailwind CSS Setup Design

## Goal

Configure Tailwind CSS v4 for the existing React, TypeScript, Vite, and
Storybook design-system project so Tailwind utilities are available in every
story.

## Approach

Use Tailwind CSS v4 with the official `@tailwindcss/vite` plugin. This matches
the project's existing Vite-based Storybook builder and avoids an unnecessary
PostCSS configuration.

## Changes

- Add `tailwindcss` and `@tailwindcss/vite` as development dependencies.
- Register the Tailwind Vite plugin through Storybook's `viteFinal` hook.
- Add `src/styles.css` with `@import "tailwindcss";`.
- Import the global stylesheet from `.storybook/preview.ts`.
- Document the Tailwind setup and basic usage in `README.md`.

## Runtime Flow

Storybook loads `.storybook/preview.ts`, which imports the global stylesheet.
Vite processes that stylesheet with the Tailwind plugin, scans project sources,
and generates the utilities used by stories and components.

## Compatibility

The setup targets the project's current Node 20+, Vite 8, and Storybook 10
toolchain. Tailwind configuration remains CSS-first; a JavaScript config file
will not be added until project-specific theme customization requires one.

## Verification

- Run the TypeScript type check.
- Run the Biome checks.
- Build the static Storybook bundle and confirm Tailwind's stylesheet is
  processed successfully.
