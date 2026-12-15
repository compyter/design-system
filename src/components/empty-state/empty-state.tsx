import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';

export type EmptyStateProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'title'
> & {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ action, className, description, title, ...props }, ref) => (
    <div
      {...props}
      className={cn(
        'flex flex-col items-center gap-1 px-5 py-10 text-center',
        className,
      )}
      ref={ref}
    >
      <p className='text-heading text-foreground'>{title}</p>
      {description ? (
        <p className='max-w-sm text-balance text-body text-muted-foreground'>
          {description}
        </p>
      ) : null}
      {action ? (
        <div className='mt-3 flex flex-wrap justify-center gap-2'>{action}</div>
      ) : null}
    </div>
  ),
);

EmptyState.displayName = 'EmptyState';
