import { Tabs as TabsPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';
import { focusRing } from '../../lib/focus-ring';

export type TabsProps = Omit<
  ComponentPropsWithoutRef<typeof TabsPrimitive.Root>,
  'asChild' | 'orientation'
>;

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Root
      {...props}
      className={cn('flex flex-col gap-4', className)}
      ref={ref}
    />
  ),
);

Tabs.displayName = 'Tabs';

export type TabsListProps = Omit<
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>,
  'asChild'
>;

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.List
      {...props}
      className={cn('flex flex-wrap gap-1', className)}
      ref={ref}
    />
  ),
);

TabsList.displayName = 'TabsList';

export type TabsTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>,
  'asChild'
>;

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Trigger
      {...props}
      className={cn(
        'inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md px-2.5 text-label text-muted-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-selected data-[state=active]:font-semibold data-[state=active]:text-selected-foreground',
        focusRing,
        className,
      )}
      ref={ref}
    />
  ),
);

TabsTrigger.displayName = 'TabsTrigger';

export type TabsContentProps = Omit<
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>,
  'asChild'
>;

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Content
      {...props}
      className={cn('rounded-lg', focusRing, className)}
      ref={ref}
    />
  ),
);

TabsContent.displayName = 'TabsContent';
