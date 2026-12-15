import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { controlVariants } from '../form-field/control-variants';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type TextareaProps = ComponentPropsWithoutRef<'textarea'> & {
  invalid?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => {
    const { fieldProps, isInvalid, required } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <textarea
        {...props}
        {...fieldProps}
        className={cn(
          controlVariants({ invalid: isInvalid }),
          'block min-h-20 py-2',
          className,
        )}
        ref={ref}
        required={required}
      />
    );
  },
);

Textarea.displayName = 'Textarea';
