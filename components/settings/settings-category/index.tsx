import { Children, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Popout } from '#components/popout';
import { Popover, type PopoverProps } from '#components/popover';
import { SETTINGS_ROW_FLASH, SettingsRowBadge, SettingsRowText } from '#components/settings-row';

export interface SettingsCategoryProps {
  /** The large heading. Without it, `description`, `info`, `badge` and `actions` are not drawn either. */
  title?: string;
  /** The name of the category in the sidebar of a SettingsModal, when it differs from the title or there is none. */
  shortTitle?: string;
  /** A smaller text under the title. A string is Discord Markdown. */
  description?: ReactNode;
  /** A Popover that opens from an information icon after the description. Needs a `description`. */
  info?: PopoverProps;
  /** Lights up the category for a moment, as after a jump from the search results. */
  flash?: boolean;
  /** A mark after the title: a word such as `Beta`, which becomes a blue badge, or an element. */
  badge?: ReactNode;
  /** Buttons on the right of the title. */
  actions?: ReactNode;
  /** An InlineNotice between the title and the settings. */
  notice?: ReactNode;
  /** Rows and groups of rows, below each other. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function SettingsCategory({ title, shortTitle = title, description, info, flash, badge, actions, notice, children, className }: SettingsCategoryProps) {
  return (
    <section data-settings-category={shortTitle} aria-label={shortTitle} className={cn('scroll-mt-6 font-dc', flash && SETTINGS_ROW_FLASH, className)}>
      {title && (
        <div className="flex items-center gap-6 pb-5">
          <div className="flex grow flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="text-[24px]/[32px] font-medium text-dc-text-strong">{title}</h3>
              {badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}
            </div>
            {description && (
              <div className="flex items-center gap-1 text-[14px]/[18px] text-dc-text-subtle">
                <div><SettingsRowText>{description}</SettingsRowText></div>
                {info && <CategoryInfo {...info} />}
              </div>
            )}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
        </div>
      )}
      <div className="flex flex-col gap-2 pt-px">
        {notice && <div className="mb-2">{notice}</div>}
        {children}
      </div>
    </section>
  );
}

function CategoryInfo({ title, onClose, ...props }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function schedule(show: boolean) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(show), show ? 250 : 150);
  }

  function close() {
    clearTimeout(timer.current);
    setOpen(false);
    onClose?.();
  }

  return (
    <div className="flex shrink-0" onMouseEnter={() => schedule(true)} onMouseLeave={() => schedule(false)} onFocus={() => schedule(true)} onBlur={() => schedule(false)} onKeyDown={(event) => event.key === 'Escape' && close()}>
      <Popout open={open} side={props.side ?? 'top'} align={props.align ?? 'center'} content={<Popover {...props} title={title} onClose={close} />}>
        <button type="button" aria-label={props['aria-label'] ?? title} className="dc-focus-ring cursor-pointer rounded-full text-dc-text" onClick={(event) => { event.stopPropagation(); schedule(true); }}>
          <Icon name="circle-information" size={16} />
        </button>
      </Popout>
    </div>
  );
}

export interface SettingsCategoryFieldSetProps {
  /** The question the rows answer, such as "Notify me when...". */
  title: string;
  /** Draws the title. When `false`, only screen readers get it. */
  showTitle?: boolean;
  /** A smaller text under the title. A string is Discord Markdown. */
  description?: ReactNode;
  /** Puts the rows closer together: 8 pixels apart in place of 16. */
  compact?: boolean;
  /** The rows, below each other. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function SettingsCategoryFieldSet({ title, showTitle = true, description, compact, children, className }: SettingsCategoryFieldSetProps) {
  const id = useId();
  return (
    <fieldset aria-describedby={description ? id : undefined} className={cn('font-dc', className)}>
      <legend className={showTitle ? cn('pt-2 text-[16px]/[20px] font-semibold text-dc-text-strong', description && 'pb-1') : 'sr-only'}>{title}</legend>
      {description && <div id={id} className="text-[14px]/[18px] text-dc-text"><SettingsRowText>{description}</SettingsRowText></div>}
      <div className={cn('flex flex-col', compact ? 'gap-2' : 'gap-4', showTitle && 'pt-4')}>{children}</div>
    </fieldset>
  );
}

export interface SettingsCategoryListProps {
  /** How many rows are always shown. The others are folded behind a row that opens them. Without it, all rows are shown. */
  visibleCount?: number;
  /** What the folded rows are called, such as `sounds` for "Show 3 more sounds". Without it, they are called items. */
  itemName?: string;
  /** What a single folded row is called, such as `sound` for "Show 1 more sound". Without it, it is called item. */
  singleItemName?: string;
  /** A few names of folded rows, shown while they are folded. */
  description?: string;
  /** Shows the folded rows at first. */
  defaultOpen?: boolean;
  /** The rows. Each one counts for `visibleCount`. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function SettingsCategoryList({ visibleCount = Infinity, itemName = 'items', singleItemName = 'item', description, defaultOpen, children, className }: SettingsCategoryListProps) {
  const rows = Children.toArray(children);
  const folded = rows.slice(visibleCount);
  const foldedName = folded.length === 1 ? singleItemName : itemName;
  return (
    <div className={cn('flex flex-col gap-2 font-dc', className)}>
      <LinedRows rows={rows.slice(0, visibleCount)} />
      {folded.length > 0 && (
        <div className="group/more">
          <Divider className="transition-opacity duration-150 group-hover/more:opacity-0" />
          <SettingsCategoryAccordion title={`Show ${folded.length} more ${foldedName}`} openTitle={`Hide ${folded.length} ${foldedName}`} description={description} defaultOpen={defaultOpen}>
            <div className="flex flex-col gap-2"><LinedRows rows={folded} /></div>
          </SettingsCategoryAccordion>
        </div>
      )}
    </div>
  );
}

function LinedRows({ rows }: { rows: readonly ReactNode[] }) {
  return rows.flatMap((row, index) => (index === 0 ? [row] : [<Divider key={`line-${index}`} />, row]));
}

function Divider({ className }: { className?: string }) {
  return <div className={cn('h-px w-full bg-dc-border-subtle', className)} />;
}

export interface SettingsCategoryAccordionProps {
  /** The text of the row while it is closed, such as "Show Advanced Voice Settings". */
  title: string;
  /** The text of the row while it is open, such as "Hide Advanced Voice Settings". */
  openTitle: string;
  /** A few names of the settings inside, shown while it is closed. */
  description?: string;
  /** Shows the settings inside at first. */
  defaultOpen?: boolean;
  /** The settings that are hidden while it is closed. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function SettingsCategoryAccordion({ title, openTitle, description, defaultOpen = false, children, className }: SettingsCategoryAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [minHeight, setMinHeight] = useState<number>();
  const id = useId();
  return (
    <div className={cn('font-dc', className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        style={{ minHeight: isOpen ? minHeight : undefined }}
        className="-mx-3 flex min-h-12 w-[calc(100%+24px)] cursor-pointer items-center gap-3 rounded-[16px] p-3 text-left dc-focus-ring transition-colors duration-150 hover:bg-dc-interactive-background-hover"
        onClick={(event) => {
          if (!isOpen) setMinHeight(event.currentTarget.clientHeight);
          setIsOpen(!isOpen);
        }}
      >
        <span className="flex grow flex-col gap-1">
          <span className="text-[16px]/[20px] font-medium text-dc-text-strong">{isOpen ? openTitle : title}</span>
          {!isOpen && description && <span className="text-[14px]/[18px] text-dc-text-subtle">{description}</span>}
        </span>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-dc-background-mod-subtle text-dc-icon-strong">
          <Icon name="chevron-large-up" className={cn('transition-transform duration-200 ease-out', !isOpen && 'rotate-x-180')} />
        </span>
      </button>
      <div id={id} className={cn('grid transition-[grid-template-rows] duration-200 ease-in-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className={cn('-mx-3 min-h-0 overflow-y-clip px-3', !isOpen && 'invisible')}>
          <div className="flex flex-col gap-4 pt-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function SettingsCategorySplit({ children, className }: {
  /** The controls, two in a row. In a window of 800 pixels or less, each has a row of its own. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}) {
  return <div className={cn('grid grid-cols-2 items-start gap-4 [@media(max-width:800px)]:grid-cols-1', className)}>{children}</div>;
}

export interface SettingsCategoryCardProps {
  /** The row at the top, usually the setting that turns the others on. */
  header?: ReactNode;
  /** The rows that depend on the `header`, in the box under it. */
  children?: ReactNode;
  /** Classes for the card. */
  className?: string;
}

export function SettingsCategoryCard({ header, children, className }: SettingsCategoryCardProps) {
  return (
    <div className={cn('w-full overflow-hidden rounded-[12px] border border-dc-border-muted', className)}>
      {header && <div className={cn('bg-dc-background-mod-muted px-5 py-3', children && 'border-b border-dc-border-muted')}>{header}</div>}
      {children && <div className="flex flex-col gap-2 bg-dc-background-mod-subtle p-5">{children}</div>}
    </div>
  );
}

/** Links to other pages, at the end of a category. The rows are of the type `link`. */
export function SettingsCategoryRelated({ children, className }: {
  /** Rows of the type `link`. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-2 pt-2 font-dc', className)}>
      <h4 className="mb-1 text-[16px]/[20px] font-semibold text-dc-text-muted">Related Settings</h4>
      {children}
    </div>
  );
}
