import type { ComponentPropsWithoutRef } from 'react';
import { cn } from './cn';

type IconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'children' | 'd'>;

function Icon({ className, d, ...props }: IconProps & { d: string }) {
  return (
    <svg
      {...props}
      aria-hidden='true'
      className={cn('size-4 shrink-0', className)}
      fill='none'
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='2'
      viewBox='0 0 16 16'
    >
      <path d={d} />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return <Icon {...props} d='m3.5 8.5 3 3 6-7' />;
}

export function MinusIcon(props: IconProps) {
  return <Icon {...props} d='M4 8h8' />;
}

export function ChevronDownIcon(props: IconProps) {
  return <Icon {...props} d='m4 6 4 4 4-4' />;
}

export function ChevronUpIcon(props: IconProps) {
  return <Icon {...props} d='m4 10 4-4 4 4' />;
}

export function ChevronLeftIcon(props: IconProps) {
  return <Icon {...props} d='m10 4-4 4 4 4' />;
}

export function ChevronRightIcon(props: IconProps) {
  return <Icon {...props} d='m6 4 4 4-4 4' />;
}

export function CloseIcon(props: IconProps) {
  return <Icon {...props} d='m4 4 8 8m0-8-8 8' />;
}

export function ExternalLinkIcon(props: IconProps) {
  return <Icon {...props} d='M6.5 3.5h-3v9h9v-3M9.5 3h3.5v3.5M13 3 7.5 8.5' />;
}
