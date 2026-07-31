import {
  type ComponentPropsWithoutRef,
  createContext,
  forwardRef,
  type ReactNode,
  useContext,
  useId,
} from "react";
import { cn } from "../../lib/cn";

type FormFieldContextValue = {
  controlId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
};

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

export function useFormFieldContext() {
  return useContext(FormFieldContext);
}

function hasRenderableContent(value: ReactNode) {
  return (
    value !== null &&
    value !== undefined &&
    typeof value !== "boolean" &&
    value !== ""
  );
}

export type FormFieldProps = ComponentPropsWithoutRef<"div"> & {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
};

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      children,
      className,
      description,
      error,
      id,
      label,
      required = false,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const controlId = id ?? `field-${generatedId}`;
    const hasDescription = hasRenderableContent(description);
    const hasError = hasRenderableContent(error);
    const descriptionId = hasDescription
      ? `${controlId}-description`
      : undefined;
    const errorId = hasError ? `${controlId}-error` : undefined;
    const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");

    return (
      <FormFieldContext.Provider
        value={{
          controlId,
          describedBy: describedBy || undefined,
          invalid: hasError,
          required,
        }}
      >
        <div className={cn("grid gap-2", className)} ref={ref} {...props}>
          <label
            className="text-sm font-medium leading-none text-foreground"
            htmlFor={controlId}
          >
            {label}
            {required ? (
              <span aria-hidden="true" className="ml-1 text-danger">
                *
              </span>
            ) : null}
          </label>
          {children}
          {hasDescription ? (
            <p className="text-sm text-muted-foreground" id={descriptionId}>
              {description}
            </p>
          ) : null}
          {hasError ? (
            <p className="text-sm text-danger" id={errorId} role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </FormFieldContext.Provider>
    );
  },
);

FormField.displayName = "FormField";
