import { Tooltip as TooltipPrimitive } from 'radix-ui';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';
import { cn } from '../../lib/cn';

const activationKeys = ['Enter', ' ', 'Escape'];

// 메뉴나 Dialog가 닫히며 돌아온 포커스도 :focus-visible이라서 직전 입력으로 구분한다.
function useFocusMovedByUser() {
  const movedByUser = useRef(true);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      movedByUser.current = !activationKeys.includes(event.key);
    };
    const handlePointerDown = () => {
      movedByUser.current = false;
    };
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, []);

  return movedByUser;
}

export type TooltipProps = Omit<
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
  'asChild' | 'children' | 'content'
> & {
  children: ReactElement;
  content: ReactNode;
};

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      className,
      collisionPadding = 8,
      content,
      sideOffset = 6,
      ...props
    },
    ref,
  ) => {
    const focusMovedByUser = useFocusMovedByUser();

    return (
      <TooltipPrimitive.Provider delayDuration={300}>
        <TooltipPrimitive.Root>
          <TooltipPrimitive.Trigger
            asChild
            onFocus={(event) => {
              if (!focusMovedByUser.current) event.preventDefault();
            }}
          >
            {children}
          </TooltipPrimitive.Trigger>
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              {...props}
              className={cn(
                'z-50 max-w-60 rounded-sm bg-foreground px-2 py-1 text-caption text-background shadow-md',
                className,
              )}
              collisionPadding={collisionPadding}
              ref={ref}
              sideOffset={sideOffset}
            >
              {content}
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      </TooltipPrimitive.Provider>
    );
  },
);

Tooltip.displayName = 'Tooltip';
