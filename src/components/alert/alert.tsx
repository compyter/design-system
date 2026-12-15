import { cva, type VariantProps } from 'class-variance-authority';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';

const alertVariants = cva(
  'rounded-lg border border-transparent px-4 py-3 text-body text-foreground',
  {
    variants: {
      variant: {
        neutral: 'bg-muted',
        success: 'bg-success-subtle',
        warning: 'bg-warning-subtle',
        danger: 'bg-danger-subtle',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export type AlertVariant = NonNullable<
  VariantProps<typeof alertVariants>['variant']
>;

const statuses: Record<AlertVariant, { className: string; label: string }> = {
  neutral: { className: 'text-muted-foreground', label: '안내' },
  success: { className: 'text-success', label: '완료' },
  warning: { className: 'text-warning', label: '주의' },
  danger: { className: 'text-danger', label: '오류' },
};

export type AlertProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  title: ReactNode;
  statusLabel?: string;
  variant?: AlertVariant;
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    { children, className, statusLabel, title, variant = 'neutral', ...props },
    ref,
  ) => {
    const status = statuses[variant];

    return (
      <div
        role={variant === 'danger' ? 'alert' : 'status'}
        {...props}
        className={cn(alertVariants({ variant }), className)}
        ref={ref}
      >
        <p className='font-semibold'>
          <span className={cn('mr-1', status.className)}>
            {statusLabel ?? status.label}
          </span>{' '}
          {title}
        </p>
        {children ? <div className='mt-1'>{children}</div> : null}
      </div>
    );
  },
);

Alert.displayName = 'Alert';
