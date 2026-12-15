import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md text-label font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary-hover',
        outline: 'border border-input bg-card text-foreground hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        danger: 'bg-danger text-danger-foreground hover:bg-danger-hover',
      },
      size: {
        sm: 'h-8 px-3',
        md: 'h-9 px-3.5',
        lg: 'h-11 px-5',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export type ButtonVariant = NonNullable<ButtonVariantProps['variant']>;
export type ButtonSize = NonNullable<ButtonVariantProps['size']>;

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, children, disabled, loading = false, size, variant, ...props },
    ref,
  ) => {
    const iconOnly = size === 'icon';

    return (
      <button
        {...props}
        aria-busy={loading ? true : props['aria-busy']}
        className={cn(buttonVariants({ size, variant }), className)}
        disabled={disabled || loading}
        ref={ref}
      >
        <span
          className={cn(
            'relative inline-flex items-center gap-1.5',
            loading && !iconOnly && 'translate-x-2.5',
          )}
        >
          {loading ? (
            <span
              aria-hidden='true'
              className={cn(
                'absolute size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none',
                iconOnly ? 'inset-0 m-auto' : 'right-full mr-1.5',
              )}
            />
          ) : null}
          {loading && iconOnly ? (
            <span className='inline-flex opacity-0'>{children}</span>
          ) : (
            children
          )}
        </span>
      </button>
    );
  },
);

Button.displayName = 'Button';
