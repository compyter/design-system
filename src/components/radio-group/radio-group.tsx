import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type RadioGroupProps = Omit<
  ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
  'asChild'
> & {
  invalid?: boolean;
};

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, invalid, ...props }, ref) => {
    const { fieldProps, labelId, required } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <RadioGroupPrimitive.Root
        {...props}
        {...fieldProps}
        aria-labelledby={labelId}
        className={cn('group/radio-group grid gap-2', className)}
        ref={ref}
        required={required}
      />
    );
  },
);

RadioGroup.displayName = 'RadioGroup';

export type RadioGroupItemProps = Omit<
  ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
  'asChild' | 'children'
>;

export const RadioGroupItem = forwardRef<
  HTMLButtonElement,
  RadioGroupItemProps
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    {...props}
    className={cn(
      'inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-input bg-card align-middle transition-colors disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary group-aria-invalid/radio-group:border-danger! group-aria-invalid/radio-group:outline-danger',
      focusRing,
      className,
    )}
    ref={ref}
  >
    <RadioGroupPrimitive.Indicator className='size-2.5 rounded-full bg-primary' />
  </RadioGroupPrimitive.Item>
));

RadioGroupItem.displayName = 'RadioGroupItem';
