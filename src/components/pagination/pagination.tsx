import { Slot } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { ChevronLeftIcon, ChevronRightIcon } from '../../lib/icons';

export type PaginationProps = ComponentPropsWithoutRef<'nav'>;

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  ({ children, ...props }, ref) => (
    <nav aria-label='페이지' {...props} ref={ref}>
      <ul className='flex flex-wrap items-center gap-0.5 sm:gap-1'>
        {children}
      </ul>
    </nav>
  ),
);

Pagination.displayName = 'Pagination';

export type PaginationItemProps = ComponentPropsWithoutRef<'button'> & {
  asChild?: boolean;
};

export const PaginationItem = forwardRef<
  HTMLButtonElement,
  PaginationItemProps
>(({ asChild = false, className, ...props }, ref) => {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <li>
      <Comp
        {...(asChild ? null : { type: 'button' })}
        {...props}
        className={cn(
          'inline-flex h-8 min-w-8 items-center justify-center gap-1 whitespace-nowrap rounded-md px-2 text-label tabular-nums transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 aria-[current=page]:bg-selected aria-[current=page]:font-semibold aria-[current=page]:text-selected-foreground',
          focusRing,
          className,
        )}
        ref={ref}
      />
    </li>
  );
});

PaginationItem.displayName = 'PaginationItem';

export const PaginationPrevious = forwardRef<
  HTMLButtonElement,
  PaginationItemProps
>(({ children = '이전', ...props }, ref) => (
  <PaginationItem {...props} ref={ref}>
    <ChevronLeftIcon />
    <Slot.Slottable child={children}>
      {(label) => <span className='max-sm:sr-only'>{label}</span>}
    </Slot.Slottable>
  </PaginationItem>
));

PaginationPrevious.displayName = 'PaginationPrevious';

export const PaginationNext = forwardRef<
  HTMLButtonElement,
  PaginationItemProps
>(({ children = '다음', ...props }, ref) => (
  <PaginationItem {...props} ref={ref}>
    <Slot.Slottable child={children}>
      {(label) => <span className='max-sm:sr-only'>{label}</span>}
    </Slot.Slottable>
    <ChevronRightIcon />
  </PaginationItem>
));

PaginationNext.displayName = 'PaginationNext';

export type PaginationEllipsisProps = ComponentPropsWithoutRef<'li'>;

export const PaginationEllipsis = forwardRef<
  HTMLLIElement,
  PaginationEllipsisProps
>(({ className, ...props }, ref) => (
  <li
    {...props}
    aria-hidden='true'
    className={cn('min-w-8 text-center text-muted-foreground', className)}
    ref={ref}
  >
    …
  </li>
));

PaginationEllipsis.displayName = 'PaginationEllipsis';
