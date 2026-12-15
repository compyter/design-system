import { Slot } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { ExternalLinkIcon } from '../../lib/icons';

export type LinkProps = ComponentPropsWithoutRef<'a'> & {
  asChild?: boolean;
  external?: boolean;
  externalLabel?: string;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      asChild = false,
      children,
      className,
      external = false,
      externalLabel = '새 창에서 열림',
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot.Root : 'a';

    return (
      <Comp
        {...(external
          ? { rel: 'noopener noreferrer', target: '_blank' }
          : null)}
        {...props}
        className={cn(
          'rounded-sm text-primary underline underline-offset-4 transition-colors hover:text-primary-hover',
          focusRing,
          className,
        )}
        ref={ref}
      >
        <Slot.Slottable>{children}</Slot.Slottable>
        {external ? (
          <>
            <ExternalLinkIcon className='ml-0.5 inline size-3.5 align-[-0.125em]' />
            <span className='sr-only'>({externalLabel})</span>
          </>
        ) : null}
      </Comp>
    );
  },
);

Link.displayName = 'Link';
