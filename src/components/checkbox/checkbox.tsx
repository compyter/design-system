import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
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
          'inline-flex size-4.5 shrink-0 items-center justify-center rounded-sm border border-input bg-card align-middle text-primary-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=indeterminate]:bg-primary',
          focusRing,
          isInvalid
            ? 'border-danger outline-danger'
            : 'data-[state=checked]:border-primary data-[state=indeterminate]:border-primary',
          className,
        )}
        ref={ref}
        required={required}
      >
        <CheckboxPrimitive.Indicator className='group/indicator'>
          <CheckIcon className='size-3.5 group-data-[state=indeterminate]/indicator:hidden' />
          <MinusIcon className='size-3.5 group-data-[state=checked]/indicator:hidden' />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);

Checkbox.displayName = 'Checkbox';
