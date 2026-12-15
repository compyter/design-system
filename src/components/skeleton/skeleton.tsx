import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type SkeletonProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'>;

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      aria-hidden='true'
      className={cn('h-4 rounded-sm bg-secondary', className)}
      ref={ref}
    />
  ),
);

Skeleton.displayName = 'Skeleton';
