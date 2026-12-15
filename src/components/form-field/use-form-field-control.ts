import type { AriaAttributes } from 'react';
import { useFormFieldContext } from './form-field';

type FormFieldControlProps = Pick<
  AriaAttributes,
  'aria-describedby' | 'aria-invalid' | 'aria-label' | 'aria-labelledby'
> & {
  id?: string;
  invalid?: boolean;
  required?: boolean;
};

export function useFormFieldControl({
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  id,
  invalid,
  required,
}: FormFieldControlProps) {
  const field = useFormFieldContext();
  const explicitAriaInvalid =
    ariaInvalid === undefined
      ? undefined
      : ariaInvalid !== false && ariaInvalid !== 'false';
  const isInvalid = explicitAriaInvalid ?? invalid ?? field?.invalid ?? false;

  return {
    fieldProps: {
      'aria-describedby': ariaDescribedBy ?? field?.describedBy,
      'aria-invalid': ariaInvalid ?? (isInvalid || undefined),
      id: field?.controlId ?? id,
    },
    isInvalid,
    labelId: ariaLabelledBy ?? (ariaLabel ? undefined : field?.labelId),
    required: required ?? field?.required,
  };
}
