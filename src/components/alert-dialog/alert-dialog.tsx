import { AlertDialog as AlertDialogPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type AlertDialogProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Root
>;

export const AlertDialog = AlertDialogPrimitive.Root;

export type AlertDialogTriggerProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Trigger
>;

export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

export type AlertDialogCancelProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Cancel
>;

export const AlertDialogCancel = AlertDialogPrimitive.Cancel;

export type AlertDialogActionProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Action
>;

export const AlertDialogAction = AlertDialogPrimitive.Action;

export type AlertDialogContentProps = Omit<
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>,
  'asChild'
>;

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className='fixed inset-0 z-50 bg-overlay' />
    <AlertDialogPrimitive.Content
      {...props}
      className={cn(
        'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg flex-col gap-4 overflow-y-auto rounded-lg border border-border bg-card p-6 text-body text-card-foreground shadow-lg outline-none *:shrink-0',
        className,
      )}
      ref={ref}
    />
  </AlertDialogPrimitive.Portal>
));

AlertDialogContent.displayName = 'AlertDialogContent';

export type AlertDialogTitleProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Title
>;

export const AlertDialogTitle = forwardRef<
  HTMLHeadingElement,
  AlertDialogTitleProps
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    {...props}
    className={cn('text-heading', className)}
    ref={ref}
  />
));

AlertDialogTitle.displayName = 'AlertDialogTitle';

export type AlertDialogDescriptionProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Description
>;

export const AlertDialogDescription = forwardRef<
  HTMLParagraphElement,
  AlertDialogDescriptionProps
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    {...props}
    className={cn('text-body text-muted-foreground', className)}
    ref={ref}
  />
));

AlertDialogDescription.displayName = 'AlertDialogDescription';

export type AlertDialogFooterProps = ComponentPropsWithoutRef<'div'>;

export const AlertDialogFooter = forwardRef<
  HTMLDivElement,
  AlertDialogFooterProps
>(({ className, ...props }, ref) => (
  <div
    {...props}
    className={cn('flex flex-wrap justify-end gap-2', className)}
    ref={ref}
  />
));

AlertDialogFooter.displayName = 'AlertDialogFooter';
