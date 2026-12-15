import { cva, type VariantProps } from 'class-variance-authority';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import { cn } from '../../lib/cn';

const avatarVariants = cva(
  'inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-secondary align-middle font-semibold text-secondary-foreground',
  {
    variants: {
      size: {
        sm: 'size-7 rounded-sm text-[0.6875rem]',
        md: 'size-9 rounded-md text-caption font-semibold',
        lg: 'size-12 rounded-lg text-heading',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export type AvatarSize = NonNullable<
  VariantProps<typeof avatarVariants>['size']
>;

export type AvatarProps = Omit<
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
  'asChild' | 'children'
> & {
  name: string;
  size?: AvatarSize;
  src?: string;
};

function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  if (words.length === 1 && /^[가-힣]+$/.test(words[0])) {
    return words[0].slice(-2);
  }
  return [words[0], ...words.slice(1).slice(-1)]
    .map(([first = '']) => first.toUpperCase())
    .join('');
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, name, size, src, ...props }, ref) => (
    <AvatarPrimitive.Root
      aria-label={name}
      role='img'
      {...props}
      className={cn(avatarVariants({ size }), className)}
      ref={ref}
    >
      <AvatarPrimitive.Image
        alt=''
        className='size-full object-cover'
        src={src}
      />
      <AvatarPrimitive.Fallback>{getInitials(name)}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  ),
);

Avatar.displayName = 'Avatar';
