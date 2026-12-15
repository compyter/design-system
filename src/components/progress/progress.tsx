import { Progress as ProgressPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type ProgressProps = Omit<
  ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
  'asChild' | 'children'
> & {
  label: string;
};

function formatPercent(value: number, max: number) {
  return `${Math.round((value / max) * 100)}%`;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      getValueLabel = formatPercent,
      label,
      max = 100,
      value = null,
      ...props
    },
    ref,
  ) => (
    <ProgressPrimitive.Root
      aria-label={label}
      {...props}
      className={cn('grid gap-1.5', className)}
      getValueLabel={getValueLabel}
      max={max}
      ref={ref}
      value={value}
    >
      <div className='flex items-baseline justify-between gap-3'>
        <span className='text-label text-foreground'>{label}</span>
        {value === null ? null : (
          <span className='shrink-0 text-caption text-muted-foreground tabular-nums'>
            {getValueLabel(value, max)}
          </span>
        )}
      </div>
      <div className='h-1.5 overflow-hidden rounded-xs bg-secondary'>
        <ProgressPrimitive.Indicator
          className='h-full bg-foreground transition-[width] data-[state=indeterminate]:w-1/3 data-[state=indeterminate]:translate-x-full data-[state=indeterminate]:animate-progress motion-reduce:data-[state=indeterminate]:animate-none'
          style={
            value === null ? undefined : { width: `${(value / max) * 100}%` }
          }
        />
      </div>
    </ProgressPrimitive.Root>
  ),
);

Progress.displayName = 'Progress';
