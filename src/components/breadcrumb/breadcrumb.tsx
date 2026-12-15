import { Slot } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { ChevronRightIcon } from '../../lib/icons';

export type BreadcrumbProps = ComponentPropsWithoutRef<'nav'>;

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ children, ...props }, ref) => (
    <nav aria-label='탐색 경로' {...props} ref={ref}>
      <ol className='flex flex-wrap items-center gap-1'>{children}</ol>
    </nav>
  ),
);

Breadcrumb.displayName = 'Breadcrumb';

export type BreadcrumbItemProps = ComponentPropsWithoutRef<'a'> & {
  asChild?: boolean;
};

export const BreadcrumbItem = forwardRef<
  HTMLAnchorElement,
  BreadcrumbItemProps
>(({ asChild = false, className, ...props }, ref) => {
  const Comp = asChild ? Slot.Root : 'a';

  return (
    <li className='group/item flex items-center gap-1'>
      <Comp
        {...props}
        className={cn(
          'rounded-sm text-body text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline aria-[current=page]:font-medium aria-[current=page]:text-foreground aria-[current=page]:no-underline',
          focusRing,
          className,
        )}
        ref={ref}
      />
      <ChevronRightIcon className='size-3.5 text-muted-foreground group-last/item:hidden' />
    </li>
  );
});

BreadcrumbItem.displayName = 'BreadcrumbItem';
