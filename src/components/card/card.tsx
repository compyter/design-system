import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export type CardProps = ComponentPropsWithoutRef<'div'>;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-6 rounded-lg border border-border bg-card py-6 text-card-foreground shadow-sm',
        className,
      )}
      ref={ref}
    />
  ),
);

Card.displayName = 'Card';

export type CardHeaderProps = ComponentPropsWithoutRef<'div'>;

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div {...props} className={cn('grid gap-2 px-6', className)} ref={ref} />
  ),
);

CardHeader.displayName = 'CardHeader';

export type CardTitleProps = ComponentPropsWithoutRef<'h3'> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Heading = 'h3', className, ...props }, ref) => (
    <Heading
      {...props}
      className={cn('text-lg font-semibold leading-tight', className)}
      ref={ref}
    />
  ),
);

CardTitle.displayName = 'CardTitle';

export type CardDescriptionProps = ComponentPropsWithoutRef<'p'>;

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    {...props}
    className={cn('text-sm text-muted-foreground', className)}
    ref={ref}
  />
));

CardDescription.displayName = 'CardDescription';

export type CardContentProps = ComponentPropsWithoutRef<'div'>;

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div {...props} className={cn('px-6', className)} ref={ref} />
  ),
);

CardContent.displayName = 'CardContent';

export type CardFooterProps = ComponentPropsWithoutRef<'div'>;

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      className={cn('flex flex-wrap items-center gap-2 px-6', className)}
      ref={ref}
    />
  ),
);

CardFooter.displayName = 'CardFooter';
