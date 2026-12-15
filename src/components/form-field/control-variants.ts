import { cva } from 'class-variance-authority';

export const controlVariants = cva(
  'w-full rounded-md border border-input bg-card px-3 text-body pointer-coarse:text-base text-foreground outline-ring transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      invalid: {
        true: 'border-danger outline-danger',
      },
    },
  },
);
