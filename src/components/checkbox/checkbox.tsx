import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { CheckIcon, MinusIcon } from '../../lib/icons';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
  'asChild' | 'children'
> & {
  invalid?: boolean;
};

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, invalid, ...props }, ref) => {
    const { fieldProps, isInvalid, required } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <CheckboxPrimitive.Root
        {...props}
        {...fieldProps}
        className={cn(
          'inline-flex size-5 shrink-0 items-center justify-center rounded-sm border border-primary bg-background align-middle text-primary-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=indeterminate]:bg-primary',
          isInvalid && 'border-danger focus-visible:ring-danger',
          className,
        )}
        ref={ref}
        required={required}
      >
        <CheckboxPrimitive.Indicator className='group/indicator'>
          <CheckIcon className='group-data-[state=indeterminate]/indicator:hidden' />
          <MinusIcon className='group-data-[state=checked]/indicator:hidden' />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);

Checkbox.displayName = 'Checkbox';
