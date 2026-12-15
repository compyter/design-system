import { Toast as ToastPrimitive } from 'radix-ui';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import { cn } from '../../lib/cn';
import { CloseIcon } from '../../lib/icons';
import { Button } from '../button/button';

export type ToastVariant = 'neutral' | 'success' | 'danger';

export type ToastOptions = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  action?: {
    label: string;
    onClick: () => void;
  };
};

const defaultLabels = {
  region: '알림',
  close: '닫기',
  success: '완료',
  danger: '오류',
};

export type ToastLabels = typeof defaultLabels;

const maxVisible = 3;

const ToastContext = createContext<((options: ToastOptions) => void) | null>(
  null,
);

export function useToast() {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error('useToast는 ToastProvider 안에서 사용해야 합니다.');
  }
  return toast;
}

type ToastProps = ToastOptions & {
  labels: ToastLabels;
  onClose: () => void;
};

function Toast({
  action,
  description,
  labels,
  onClose,
  title,
  variant = 'neutral',
}: ToastProps) {
  // Radix가 글자 노드를 그대로 이어 붙여 읽어 주므로 조각 사이에 공백을 둔다.
  return (
    <ToastPrimitive.Root
      className='flex items-start gap-2 rounded-lg border border-border bg-card py-2.5 pr-2.5 pl-4 text-body text-card-foreground shadow-md outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 data-[swipe=cancel]:transition-transform data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x)'
      duration={action || variant === 'danger' ? 10_000 : 5_000}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
      type={variant === 'danger' ? 'foreground' : 'background'}
    >
      <div className='flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2'>
        <div className='min-w-0 flex-auto py-1.5'>
          <ToastPrimitive.Title className='font-semibold'>
            {variant === 'neutral' ? null : (
              <>
                <span
                  className={cn(
                    'mr-1',
                    variant === 'danger' ? 'text-danger' : 'text-success',
                  )}
                >
                  {labels[variant]}
                </span>{' '}
              </>
            )}
            {title}{' '}
          </ToastPrimitive.Title>
          {description ? (
            <ToastPrimitive.Description className='text-muted-foreground'>
              {description}{' '}
            </ToastPrimitive.Description>
          ) : null}
        </div>
        {action ? (
          <ToastPrimitive.Action
            altText={action.label}
            asChild
            onClick={action.onClick}
          >
            <Button size='sm' variant='outline'>
              {action.label}
            </Button>
          </ToastPrimitive.Action>
        ) : null}
      </div>
      <ToastPrimitive.Close aria-label={labels.close} asChild>
        <Button className='size-8' size='icon' variant='ghost'>
          <CloseIcon />
        </Button>
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
}

export type ToastProviderProps = {
  children: ReactNode;
  labels?: Partial<ToastLabels>;
};

export function ToastProvider({ children, labels }: ToastProviderProps) {
  const [toasts, setToasts] = useState<(ToastOptions & { id: number })[]>([]);
  const nextId = useRef(0);
  const allLabels = { ...defaultLabels, ...labels };

  const toast = useCallback((options: ToastOptions) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((current) => [
      ...current.slice(1 - maxVisible),
      { ...options, id },
    ]);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      <ToastPrimitive.Provider label={allLabels.region}>
        {children}
        {toasts.map(({ id, ...options }) => (
          <Toast
            {...options}
            key={id}
            labels={allLabels}
            onClose={() =>
              setToasts((current) => current.filter((item) => item.id !== id))
            }
          />
        ))}
        <ToastPrimitive.Viewport
          className='fixed right-4 bottom-4 z-60 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 outline-none'
          label={`${allLabels.region} ({hotkey})`}
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

ToastProvider.displayName = 'ToastProvider';
