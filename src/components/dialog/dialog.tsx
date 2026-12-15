import { Dialog as DialogPrimitive } from 'radix-ui';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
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
      <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-overlay' />
      <DialogPrimitive.Content
        {...props}
        className={cn(
          'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg flex-col gap-4 overflow-y-auto rounded-lg border border-border bg-card p-6 text-body text-card-foreground shadow-lg outline-none *:not-data-dialog-body:shrink-0',
          className,
        )}
        ref={ref}
      >
        {children}
        <DialogPrimitive.Close
          aria-label={closeLabel}
          className={cn(
            buttonVariants({ size: 'icon', variant: 'ghost' }),
            'absolute top-5 right-5 size-8',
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
      className={cn('pr-8 text-heading', className)}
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
    className={cn('text-body text-muted-foreground', className)}
    ref={ref}
  />
));

DialogDescription.displayName = 'DialogDescription';

const focusable =
  'a[href], button, input, select, textarea, summary, [tabindex]';

export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;

export const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ children, className, ...props }, ref) => {
    const bodyRef = useRef<HTMLDivElement>(null);
    const [overflows, setOverflows] = useState(false);
    const [hasControl, setHasControl] = useState(false);

    useImperativeHandle(ref, () => bodyRef.current as HTMLDivElement);

    useLayoutEffect(() => {
      const body = bodyRef.current;
      if (!body) {
        return;
      }
      const update = () => {
        setOverflows(body.scrollHeight > body.clientHeight);
        setHasControl(body.querySelector(focusable) !== null);
      };
      update();
      const observer = new ResizeObserver(update);
      observer.observe(body);
      return () => observer.disconnect();
    });

    return (
      <div
        tabIndex={overflows && !hasControl ? 0 : undefined}
        {...props}
        className={cn(
          '-mx-6 -my-1 flex flex-col gap-4 px-6 py-1 outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 [@media(min-height:20rem)]:overflow-y-auto',
          overflows && 'my-0 border-border border-y py-3',
          className,
        )}
        data-dialog-body=''
        ref={bodyRef}
      >
        {children}
      </div>
    );
  },
);

DialogBody.displayName = 'DialogBody';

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
