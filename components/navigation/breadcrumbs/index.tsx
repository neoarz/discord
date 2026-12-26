import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';

export interface BreadcrumbsItem {
  /** The name of the page. Give every item a different one. */
  readonly label: string;
  /** Makes the name a button, and is called by a click on it. */
  readonly onClick?: () => void;
}

export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** The pages from the first to the last, with an arrow between them. */
  items: readonly BreadcrumbsItem[];
  /** The position of the open page, counted from 0. It is drawn brighter. Without it, that is the last item. */
  selected?: number;
}

export function Breadcrumbs({ items, selected = items.length - 1, className, ...props }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumbs" className={cn('max-w-full min-w-0 overflow-hidden font-dc text-[14px] leading-none font-semibold', className)} {...props}>
      <ol className="flex items-center">
        {items.map(({ label, onClick }, index) => {
          const isLast = index === items.length - 1;
          const current = index === selected ? 'page' : undefined;
          const colorClass = current && 'text-dc-interactive-text-active';
          return (
            <li key={label} className={cn('flex items-center text-dc-text-muted', isLast && 'overflow-hidden')}>
              {onClick ? (
                <button type="button" aria-current={current} className={cn('cursor-pointer overflow-hidden rounded-[4px] text-left -outline-offset-2 outline-dc-border-focus focus-visible:outline-2', colorClass)} onClick={onClick}>{label}</button>
              ) : (
                <span aria-current={current} className={colorClass}>{label}</span>
              )}
              {!isLast && <Icon name="chevron-small-right" size={18} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
