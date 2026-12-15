import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

const spinnerVariants = cva(
  'inline-block shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent align-middle motion-reduce:animate-none',
  {
    variants: {
      size: {
        sm: 'size-3.5',
        md: 'size-5',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export type SpinnerSize = NonNullable<
  VariantProps<typeof spinnerVariants>['size']
>;

export type SpinnerProps = Omit<
  ComponentPropsWithoutRef<'span'>,
  'children'
> & {
  label?: string;
  size?: SpinnerSize;
};

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, label = '불러오는 중', size, ...props }, ref) => {
    const decorative = String(props['aria-hidden']) === 'true';

    return (
      <span
        role={decorative ? undefined : 'status'}
        {...props}
        className={cn(spinnerVariants({ size }), className)}
        ref={ref}
      >
        {decorative ? null : <span className='sr-only'>{label}</span>}
      </span>
    );
  },
);

Spinner.displayName = 'Spinner';
