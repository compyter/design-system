import { Select as SelectPrimitive } from 'radix-ui';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '../../lib/icons';
import { controlVariants } from '../form-field/control-variants';
import { useFormFieldControl } from '../form-field/use-form-field-control';

export type SelectProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Root>;

export function Select(props: SelectProps) {
  const { required } = useFormFieldControl(props);

  return <SelectPrimitive.Root {...props} required={required} />;
}

Select.displayName = 'Select';

export type SelectTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>,
  'asChild' | 'children' | 'placeholder'
> & {
  invalid?: boolean;
  placeholder?: ReactNode;
};

export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, invalid, placeholder, ...props }, ref) => {
    const { fieldProps, isInvalid } = useFormFieldControl({
      ...props,
      invalid,
    });

    return (
      <SelectPrimitive.Trigger
        {...props}
        {...fieldProps}
        className={cn(
          controlVariants({ invalid: isInvalid }),
          'flex h-9 items-center justify-between gap-2 data-placeholder:text-muted-foreground',
          className,
        )}
        ref={ref}
      >
        <span className='truncate'>
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <ChevronDownIcon className='text-muted-foreground' />
      </SelectPrimitive.Trigger>
    );
  },
);

SelectTrigger.displayName = 'SelectTrigger';

export type SelectContentProps = Omit<
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>,
  'asChild' | 'position'
>;

export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(
  ({ children, className, sideOffset = 4, ...props }, ref) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        {...props}
        className={cn(
          'z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) max-w-(--radix-select-content-available-width) overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-md',
          className,
        )}
        position='popper'
        ref={ref}
        sideOffset={sideOffset}
      >
        <SelectPrimitive.ScrollUpButton className='flex justify-center py-1'>
          <ChevronUpIcon />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className='p-1'>
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className='flex justify-center py-1'>
          <ChevronDownIcon />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);

SelectContent.displayName = 'SelectContent';

export type SelectItemProps = Omit<
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>,
  'asChild'
>;

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(
  ({ children, className, ...props }, ref) => (
    <SelectPrimitive.Item
      {...props}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm py-1.5 pr-8 pl-2 text-body outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:pointer-events-none data-disabled:opacity-50 data-[state=checked]:bg-selected data-[state=checked]:text-selected-foreground data-[state=unchecked]:data-highlighted:bg-muted',
        className,
      )}
      ref={ref}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className='absolute right-2'>
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  ),
);

SelectItem.displayName = 'SelectItem';
