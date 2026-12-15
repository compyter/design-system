import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { controlVariants } from '../form-field/control-variants';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type InputProps = ComponentPropsWithoutRef<'input'> & {
  invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, ...props }, ref) => {
    const { fieldProps, isInvalid, required } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <input
        {...props}
        {...fieldProps}
        className={cn(
          controlVariants({ invalid: isInvalid }),
          'flex h-10',
          className,
        )}
        ref={ref}
        required={required}
      />
    );
  },
);

Input.displayName = 'Input';
