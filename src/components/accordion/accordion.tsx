import { Accordion as AccordionPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { ChevronDownIcon } from '../../lib/icons';

export type AccordionProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Root
>;

export const Accordion = AccordionPrimitive.Root;

export type AccordionItemProps = Omit<
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>,
  'asChild'
>;

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, ...props }, ref) => (
    <AccordionPrimitive.Item
      {...props}
      className={cn('border-border border-b', className)}
      ref={ref}
    />
  ),
);

AccordionItem.displayName = 'AccordionItem';

export type AccordionTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>,
  'asChild'
> & {
  headingAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};

export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(({ children, className, headingAs: Heading = 'h3', ...props }, ref) => (
  <AccordionPrimitive.Header asChild>
    <Heading>
      <AccordionPrimitive.Trigger
        {...props}
        className={cn(
          'group/trigger flex w-full items-center justify-between gap-4 px-2 py-3 text-left text-label outline-ring transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        ref={ref}
      >
        {children}
        <ChevronDownIcon className='text-muted-foreground transition-transform group-data-[state=open]/trigger:rotate-180' />
      </AccordionPrimitive.Trigger>
    </Heading>
  </AccordionPrimitive.Header>
));

AccordionTrigger.displayName = 'AccordionTrigger';

export type AccordionContentProps = Omit<
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>,
  'asChild'
>;

export const AccordionContent = forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Content
    {...props}
    className={cn('px-2 pt-1 pb-4 text-body', className)}
    ref={ref}
  />
));

AccordionContent.displayName = 'AccordionContent';
