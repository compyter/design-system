import { Tooltip as TooltipPrimitive } from 'radix-ui';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';

export type TooltipProps = Omit<
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
  'asChild' | 'children' | 'content'
> & {
  children: ReactElement;
  content: ReactNode;
};

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      className,
      collisionPadding = 8,
      content,
      sideOffset = 6,
      ...props
    },
    ref,
  ) => (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            {...props}
            className={cn(
              'z-50 max-w-60 rounded-sm bg-foreground px-2 py-1 text-caption text-background shadow-md',
              className,
            )}
            collisionPadding={collisionPadding}
            ref={ref}
            sideOffset={sideOffset}
          >
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  ),
);

Tooltip.displayName = 'Tooltip';
