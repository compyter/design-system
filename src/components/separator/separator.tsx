import { Separator as SeparatorPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type SeparatorProps = Omit<
  ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>,
  'asChild' | 'children'
>;

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, ...props }, ref) => (
    <SeparatorPrimitive.Root
      {...props}
      className={cn(
        'shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
        className,
      )}
      ref={ref}
    />
  ),
);

Separator.displayName = 'Separator';
