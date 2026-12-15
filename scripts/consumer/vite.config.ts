import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: mode === 'tailwind' ? [tailwindcss()] : [],
  resolve: { alias: { '#styles.css': `/${mode}.css` } },
  build: {
    outDir: `dist/${mode}`,
    rolldownOptions: {
      input: mode === 'button' ? 'button.ts' : 'index.html',
    },
  },
}));
