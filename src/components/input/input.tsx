import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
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
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50',
          isInvalid && 'border-danger focus-visible:ring-danger',
          className,
        )}
        ref={ref}
        required={required}
      />
    );
  },
);

Input.displayName = 'Input';
