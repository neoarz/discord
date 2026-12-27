import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';

export function Table({ className, ...props }: ComponentProps<'table'>) {
  return <table className={cn('w-full border-separate border-spacing-0 border-t border-dc-border-subtle px-2 pb-2 text-left font-dc text-[14px]/[18px]', className)} {...props} />;
}

export interface TableHeadingProps extends ComponentProps<'th'> {
  /** Colors the heading, for the column the rows are sorted by. Sort the rows yourself. */
  sorted?: 'ascending' | 'descending';
  /** Makes the heading a button with a filter icon. */
  filterable?: boolean;
  /** Makes the text stronger and the filter icon blue, while this column hides some rows. */
  filtered?: boolean;
  /** Called when someone clicks the heading. It needs `filterable`. */
  onFilter?: () => void;
}

export function TableHeading({ sorted, filterable, filtered, onFilter, className, children, ...props }: TableHeadingProps) {
  const contentClass = cn('flex items-center gap-1 text-[14px]/[18px] font-medium text-dc-text', filtered && 'text-dc-text-strong', sorted && 'text-dc-text-brand');
  return (
    <th scope="col" aria-sort={sorted} className={cn('px-2 pt-2 pb-4 text-left align-middle', className)} {...props}>
      {filterable ? (
        <button type="button" className={cn('dc-focus-ring cursor-pointer rounded-[4px] text-left', contentClass)} onClick={onFilter}>
          {children}
          <Icon name="filters-horizontal" size={16} className={cn('m-0.5 shrink-0 rotate-90 text-dc-text-muted', filtered && 'text-dc-control-brand-foreground')} />
        </button>
      ) : <span className={contentClass}>{children}</span>}
    </th>
  );
}

export function TableHead({ className, children, ...props }: ComponentProps<'thead'>) {
  return <thead className={cn('relative', className)} {...props}><tr className="relative after:absolute after:inset-x-[-8px] after:bottom-2 after:h-px after:shadow-[0_1px_0_#00000033,0_1.5px_0_#0000000a,0_2px_0_#0000000a] after:content-[''] dc-light:after:shadow-[0_1px_0_#0000001f,0_1.5px_0_#0000000a,0_2px_0_#0000000a]">{children}</tr></thead>;
}

export interface TableRowProps extends ComponentProps<'tr'> {
  /** Colors the row as selected. Its checkbox is yours to check. */
  selected?: boolean;
  /** Highlights the row while its details are open beside the table. It wins over `selected`. */
  open?: boolean;
  /** Blurs the row and moves a shimmer over it until its data is up to date. */
  loading?: boolean;
  /** Draws the row as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

/** Unlike `dc-hover`, a focused checkbox or button in the row does not count. */
const ROW_HOVER_CLASS = '[&:is(:hover,[data-discord-hovered])>td]:before:opacity-0 [&:is(:hover,[data-discord-hovered])+tr>td]:before:opacity-0';
const ROW_LOADING_CLASS = "relative blur-[3px] duration-64 after:absolute after:inset-0 after:bg-[linear-gradient(-45deg,transparent,#ffffff0d,transparent)] after:content-[''] motion-safe:after:-translate-x-full motion-safe:after:-skew-x-20 motion-safe:after:animate-[dc-table-shimmer_.5s_ease-in-out_infinite]";

export function TableRow({ selected, open, loading, hovered, className, ...props }: TableRowProps) {
  const background = open
    ? '*:bg-dc-message-highlight-background'
    : selected
      ? '*:bg-dc-interactive-background-selected'
      : '[&:is(:hover,[data-discord-hovered])>td]:bg-dc-interactive-background-hover';
  return (
    <tr
      aria-selected={selected}
      aria-busy={loading}
      data-discord-hovered={hovered || undefined}
      className={cn('group/row transition-[filter] duration-600 ease-in-out *:first:rounded-l-[8px] *:last:rounded-r-[8px]', ROW_HOVER_CLASS, background, props.onClick && 'cursor-pointer', loading && ROW_LOADING_CLASS, className)}
      {...props}
    />
  );
}

export interface TableCellProps extends ComponentProps<'td'> {
  /** Space of 4 pixels around the content, in place of 8. */
  compact?: boolean;
}

export function TableCell({ compact, className, ...props }: TableCellProps) {
  return <td className={cn("relative p-2 align-middle font-medium text-dc-text before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-dc-border-subtle before:content-[''] group-first/row:before:hidden", compact && 'p-1', className)} {...props} />;
}
