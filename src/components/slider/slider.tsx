import { Slider as SliderPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type SliderProps = Omit<
  ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
  'asChild' | 'children' | 'orientation'
> & {
  formatValue?: (value: number) => string;
  invalid?: boolean;
  thumbLabels?: [minimum: string, maximum: string];
};

export const Slider = forwardRef<HTMLSpanElement, SliderProps>(
  (
    {
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      className,
      defaultValue,
      disabled,
      formatValue,
      id,
      invalid,
      min = 0,
      onValueChange,
      thumbLabels = ['최솟값', '최댓값'],
      value,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(
      defaultValue ?? [min],
    );
    const values = value ?? uncontrolledValue;
    const {
      fieldProps: { id: controlId, ...thumbProps },
      isInvalid,
      labelId,
    } = useFormFieldControl({
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      id,
      invalid,
    });
    const name = { 'aria-label': ariaLabel, 'aria-labelledby': labelId };
    const isRange = values.length > 1;
    const thumbNames = isRange
      ? thumbLabels.map((label) => ({ 'aria-label': label }))
      : [name];

    return (
      <SliderPrimitive.Root
        {...props}
        {...(isRange ? { ...name, role: 'group' } : null)}
        className={cn(
          'relative flex h-9 w-full cursor-pointer touch-none select-none items-center data-disabled:cursor-not-allowed data-disabled:opacity-50',
          className,
        )}
        disabled={disabled}
        id={controlId}
        min={min}
        onValueChange={(next) => {
          setUncontrolledValue(next);
          onValueChange?.(next);
        }}
        ref={ref}
        value={values}
      >
        <SliderPrimitive.Track className='relative h-1 grow rounded-sm bg-input'>
          <SliderPrimitive.Range className='absolute h-full rounded-sm bg-primary' />
        </SliderPrimitive.Track>
        {thumbNames.map((thumbName, index) => (
          <SliderPrimitive.Thumb
            {...thumbProps}
            {...thumbName}
            aria-disabled={disabled || undefined}
            aria-valuetext={formatValue?.(values[index])}
            className={cn(
              'block size-5 rounded-full border-2 border-primary bg-card',
              focusRing,
              isInvalid && 'border-danger outline-danger',
            )}
            key={thumbName['aria-label'] ?? 'value'}
          />
        ))}
      </SliderPrimitive.Root>
    );
  },
);

Slider.displayName = 'Slider';
