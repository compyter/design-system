import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { cn } from '../../lib/cn';

export type TableProps = ComponentPropsWithoutRef<'table'> & {
  caption: ReactNode;
  captionHidden?: boolean;
};

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ caption, captionHidden = false, children, className, ...props }, ref) => {
    const captionId = useId();
    const containerRef = useRef<HTMLDivElement>(null);
    const [scrollable, setScrollable] = useState(false);

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const observer = new ResizeObserver(() =>
        setScrollable(container.scrollWidth > container.clientWidth),
      );
      observer.observe(container);
      for (const child of container.children) observer.observe(child);

      return () => observer.disconnect();
    }, []);

    return (
      <div
        {...(scrollable
          ? { 'aria-labelledby': captionId, role: 'region', tabIndex: 0 }
          : null)}
        className='relative overflow-x-auto outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2'
        ref={containerRef}
      >
        <table
          {...props}
          className={cn('w-full text-body', className)}
          ref={ref}
        >
          <caption
            className={
              captionHidden ? 'sr-only' : 'px-4 py-3 text-left text-heading'
            }
            id={captionId}
          >
            {caption}
          </caption>
          {children}
        </table>
      </div>
    );
  },
);

Table.displayName = 'Table';

export type TableHeaderProps = ComponentPropsWithoutRef<'thead'>;

export const TableHeader = forwardRef<
  HTMLTableSectionElement,
  TableHeaderProps
>(({ className, ...props }, ref) => (
  <thead
    {...props}
    className={cn(
      'whitespace-nowrap bg-muted text-caption text-muted-foreground',
      className,
    )}
    ref={ref}
  />
));

TableHeader.displayName = 'TableHeader';

export type TableBodyProps = ComponentPropsWithoutRef<'tbody'>;

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  (props, ref) => <tbody {...props} ref={ref} />,
);

TableBody.displayName = 'TableBody';

export type TableFooterProps = ComponentPropsWithoutRef<'tfoot'>;

export const TableFooter = forwardRef<
  HTMLTableSectionElement,
  TableFooterProps
>(({ className, ...props }, ref) => (
  <tfoot
    {...props}
    className={cn('font-semibold [&_th]:font-semibold', className)}
    ref={ref}
  />
));

TableFooter.displayName = 'TableFooter';

export type TableRowProps = ComponentPropsWithoutRef<'tr'> & {
  selected?: boolean;
};

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, selected, ...props }, ref) => (
    <tr
      aria-selected={selected}
      {...props}
      className={cn(
        'border-border border-t in-[thead]:border-t-0 aria-selected:bg-selected',
        className,
      )}
      ref={ref}
    />
  ),
);

TableRow.displayName = 'TableRow';

export type TableHeadProps = ComponentPropsWithoutRef<'th'> & {
  numeric?: boolean;
};

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, numeric = false, ...props }, ref) => (
    <th
      scope='col'
      {...props}
      className={cn(
        'px-4 py-2 font-medium',
        numeric ? 'text-right' : 'text-left',
        className,
      )}
      ref={ref}
    />
  ),
);

TableHead.displayName = 'TableHead';

export type TableCellProps = ComponentPropsWithoutRef<'td'> & {
  numeric?: boolean;
};

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, numeric = false, ...props }, ref) => (
    <td
      {...props}
      className={cn(
        'px-4 py-2',
        numeric && 'whitespace-nowrap text-right tabular-nums',
        className,
      )}
      ref={ref}
    />
  ),
);

TableCell.displayName = 'TableCell';
