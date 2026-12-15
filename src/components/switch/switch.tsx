import { Switch as SwitchPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type SwitchProps = Omit<
  ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
  'asChild' | 'children'
> & {
  invalid?: boolean;
};

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, invalid, ...props }, ref) => {
    const { fieldProps, isInvalid, required } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <SwitchPrimitive.Root
        {...props}
        {...fieldProps}
        className={cn(
          'group/switch inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-input bg-card align-middle transition-colors disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary',
          focusRing,
          isInvalid
            ? 'border-danger outline-danger'
            : 'data-[state=checked]:border-primary',
          className,
        )}
        ref={ref}
        required={required}
      >
        <SwitchPrimitive.Thumb className='size-3.5 translate-x-0.5 rounded-full bg-input transition group-data-[state=checked]/switch:translate-x-4.5 group-data-[state=checked]/switch:bg-primary-foreground' />
      </SwitchPrimitive.Root>
    );
  },
);

Switch.displayName = 'Switch';
