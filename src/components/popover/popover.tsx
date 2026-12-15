import { Popover as PopoverPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type PopoverProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Root
>;

export const Popover = PopoverPrimitive.Root;

export type PopoverTriggerProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Trigger
>;

export const PopoverTrigger = PopoverPrimitive.Trigger;

export type PopoverCloseProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Close
>;

export const PopoverClose = PopoverPrimitive.Close;

export type PopoverContentProps = Omit<
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>,
  'asChild'
>;

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  (
    {
      align = 'start',
      className,
      collisionPadding = 8,
      sideOffset = 4,
      ...props
    },
    ref,
  ) => (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        {...props}
        align={align}
        className={cn(
          'z-50 flex max-h-(--radix-popover-content-available-height) w-80 max-w-(--radix-popover-content-available-width) flex-col gap-4 overflow-y-auto rounded-lg border border-border bg-card p-4 text-body text-card-foreground shadow-md outline-none *:shrink-0',
          className,
        )}
        collisionPadding={collisionPadding}
        ref={ref}
        sideOffset={sideOffset}
      />
    </PopoverPrimitive.Portal>
  ),
);

PopoverContent.displayName = 'PopoverContent';

export type PopoverTitleProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Title
>;

export const PopoverTitle = forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  ({ className, ...props }, ref) => (
    <PopoverPrimitive.Title
      {...props}
      className={cn('text-heading', className)}
      ref={ref}
    />
  ),
);

PopoverTitle.displayName = 'PopoverTitle';
