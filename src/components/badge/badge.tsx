import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export const badgeVariants = cva(
  'inline-flex items-center whitespace-nowrap rounded-sm border border-transparent px-1.5 py-0.5 text-xs font-semibold',
  {
    variants: {
      variant: {
        primary: 'bg-selected text-selected-foreground',
        secondary: 'bg-muted text-muted-foreground',
        outline: 'border-border text-foreground',
        success: 'bg-success-subtle text-success',
        warning: 'bg-warning-subtle text-warning',
        danger: 'bg-danger-subtle text-danger',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  },
);

export type BadgeVariant = NonNullable<
  VariantProps<typeof badgeVariants>['variant']
>;

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  variant?: BadgeVariant;
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      {...props}
      className={cn(badgeVariants({ variant }), className)}
      ref={ref}
    />
  ),
);

Badge.displayName = 'Badge';
