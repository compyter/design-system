import { Dialog as DialogPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { CloseIcon } from '../../lib/icons';
import { buttonVariants } from '../button/button';

export type DialogProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

export const Dialog = DialogPrimitive.Root;

export type DialogTriggerProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Trigger
>;

export const DialogTrigger = DialogPrimitive.Trigger;

export type DialogCloseProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Close
>;

export const DialogClose = DialogPrimitive.Close;

export type DialogContentProps = Omit<
  ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
  'asChild'
> & {
  closeLabel?: string;
};

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  ({ children, className, closeLabel = '닫기', ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-background/80' />
      <DialogPrimitive.Content
        {...props}
        className={cn(
          'fixed inset-0 z-50 m-auto grid h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg grid-cols-1 gap-4 overflow-y-auto rounded-lg border border-border bg-card p-6 text-card-foreground shadow-md focus-visible:outline-none',
          className,
        )}
        ref={ref}
      >
        {children}
        <DialogPrimitive.Close
          aria-label={closeLabel}
          className={cn(
            buttonVariants({ size: 'sm', variant: 'ghost' }),
            'absolute top-5 right-5 size-8 px-0',
          )}
        >
          <CloseIcon />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  ),
);

DialogContent.displayName = 'DialogContent';

export type DialogTitleProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Title
>;

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => (
    <DialogPrimitive.Title
      {...props}
      className={cn('pr-8 text-lg font-semibold leading-tight', className)}
      ref={ref}
    />
  ),
);

DialogTitle.displayName = 'DialogTitle';

export type DialogDescriptionProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Description
>;

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    {...props}
    className={cn('text-sm text-muted-foreground', className)}
    ref={ref}
  />
));

DialogDescription.displayName = 'DialogDescription';

export type DialogFooterProps = ComponentPropsWithoutRef<'div'>;

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      className={cn('flex flex-wrap justify-end gap-2', className)}
      ref={ref}
    />
  ),
);

DialogFooter.displayName = 'DialogFooter';
