import { Children, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';

/** Put a CollapsibleItem in it for each part. It has its own box outside a Container. */
export function Collapsible({ className, ...props }: ComponentProps<'div'>) {
  if (Children.toArray(props.children).length === 0) return null;
  return (
    <div
      className={cn(
        'dc-app-component flex max-w-[600px] flex-col rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 font-dc in-data-discord-container:rounded-none in-data-discord-container:border-0 in-data-discord-container:bg-transparent in-data-discord-container:p-0 in-data-discord-container:not-last:border-b in-data-discord-container:not-last:pb-2',
        className,
      )}
      {...props}
    />
  );
}

export interface CollapsibleItemProps {
  /** The line you click, as plain text. Cut off when it does not fit on one line. */
  label: string;
  /** A smaller text under the label, as plain text, up to two lines. */
  description?: string;
  /** Shows the content at first. */
  defaultOpen?: boolean;
  /** Called with `true` when it opens and with `false` when it closes. */
  onOpenChange?: (open: boolean) => void;
  /** What it shows when it is open: TextDisplay, Section, ActionRow and other app components. */
  children: ReactNode;
}

export function CollapsibleItem({ label, description, defaultOpen = false, onOpenChange, children }: CollapsibleItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  function toggle() {
    setIsOpen(!isOpen);
    onOpenChange?.(!isOpen);
  }

  const id = useId();
  return (
    <div className="border-b border-dc-border-subtle py-2 first:pt-0 last:border-b-0 last:pb-0">
      <button type="button" id={`${id}-trigger`} aria-expanded={isOpen} aria-controls={id} className="dc-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 rounded-[4px] text-left" onClick={toggle}>
        <span className="min-w-0 wrap-anywhere">
          <span className="block truncate text-[14px]/[18px] font-medium text-dc-text">{label}</span>
          {description && <span className="line-clamp-2 text-[12px]/[16px] text-dc-text-muted">{description}</span>}
        </span>
        <Icon name="chevron-large-down" size={18} className={cn('shrink-0 text-dc-icon-strong motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out', !isOpen && '-rotate-90')} />
      </button>
      <div id={id} role="group" aria-labelledby={`${id}-trigger`} inert={!isOpen} className={cn('grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200 motion-safe:ease-in-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-2 pt-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
