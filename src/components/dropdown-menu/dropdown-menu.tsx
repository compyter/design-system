import { cva, type VariantProps } from 'class-variance-authority';
import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { CheckIcon } from '../../lib/icons';

export type DropdownMenuProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Root
>;

export const DropdownMenu = DropdownMenuPrimitive.Root;

export type DropdownMenuTriggerProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Trigger
>;

export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export type DropdownMenuContentProps = Omit<
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>,
  'asChild'
>;

export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(
  (
    {
      align = 'start',
      className,
      collisionPadding = 8,
      sideOffset = 4,
      ...props
    },
    ref,
  ) => (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        {...props}
        align={align}
        className={cn(
          'z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-40 max-w-(--radix-dropdown-menu-content-available-width) overflow-y-auto rounded-lg border border-border bg-card p-1 text-card-foreground shadow-md outline-none',
          className,
        )}
        collisionPadding={collisionPadding}
        ref={ref}
        sideOffset={sideOffset}
      />
    </DropdownMenuPrimitive.Portal>
  ),
);

DropdownMenuContent.displayName = 'DropdownMenuContent';

const itemVariants = cva(
  'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-body outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:pointer-events-none data-disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'data-highlighted:bg-muted',
        danger: 'text-danger data-highlighted:bg-danger-subtle',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type DropdownMenuItemVariant = NonNullable<
  VariantProps<typeof itemVariants>['variant']
>;

export type DropdownMenuItemProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> & {
  variant?: DropdownMenuItemVariant;
};

export const DropdownMenuItem = forwardRef<
  HTMLDivElement,
  DropdownMenuItemProps
>(({ className, variant, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    {...props}
    className={cn(itemVariants({ variant }), className)}
    ref={ref}
  />
));

DropdownMenuItem.displayName = 'DropdownMenuItem';

export type DropdownMenuCheckboxItemProps = Omit<
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  'asChild'
>;

export const DropdownMenuCheckboxItem = forwardRef<
  HTMLDivElement,
  DropdownMenuCheckboxItemProps
>(({ children, className, onSelect, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    {...props}
    className={cn(itemVariants(), 'pr-8', className)}
    onSelect={(event) => {
      event.preventDefault();
      onSelect?.(event);
    }}
    ref={ref}
  >
    {children}
    <DropdownMenuPrimitive.ItemIndicator className='absolute right-2 text-primary'>
      <CheckIcon />
    </DropdownMenuPrimitive.ItemIndicator>
  </DropdownMenuPrimitive.CheckboxItem>
));

DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

export type DropdownMenuGroupProps = Omit<
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Group>,
  'asChild'
> & {
  label: string;
};

export const DropdownMenuGroup = forwardRef<
  HTMLDivElement,
  DropdownMenuGroupProps
>(({ children, label, ...props }, ref) => (
  <DropdownMenuPrimitive.Group aria-label={label} {...props} ref={ref}>
    <DropdownMenuPrimitive.Label className='px-2 py-1.5 text-caption text-muted-foreground'>
      {label}
    </DropdownMenuPrimitive.Label>
    {children}
  </DropdownMenuPrimitive.Group>
));

DropdownMenuGroup.displayName = 'DropdownMenuGroup';

export type DropdownMenuSeparatorProps = Omit<
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>,
  'asChild' | 'children'
>;

export const DropdownMenuSeparator = forwardRef<
  HTMLDivElement,
  DropdownMenuSeparatorProps
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    {...props}
    className={cn('-mx-1 my-1 h-px bg-border', className)}
    ref={ref}
  />
));

DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';
