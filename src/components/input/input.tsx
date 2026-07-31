import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";
import { useFormFieldContext } from "../form-field/form-field";

export type InputProps = ComponentPropsWithoutRef<"input"> & {
  invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      className,
      id,
      invalid,
      required,
      ...props
    },
    ref,
  ) => {
    const field = useFormFieldContext();
    const explicitAriaInvalid =
      ariaInvalid === undefined
        ? undefined
        : ariaInvalid !== false && ariaInvalid !== "false";
    const isInvalid = explicitAriaInvalid ?? invalid ?? field?.invalid ?? false;

    return (
      <input
        aria-describedby={ariaDescribedBy ?? field?.describedBy}
        aria-invalid={ariaInvalid ?? (isInvalid || undefined)}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
          isInvalid && "border-danger focus-visible:ring-danger",
          className,
        )}
        id={field?.controlId ?? id}
        ref={ref}
        required={required ?? field?.required}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
