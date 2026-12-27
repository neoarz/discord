import { useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface MessageSearchFilter {
  /** The word before the colon, such as `from`, `in`, `has` or `before`. */
  readonly name: string;
  /** The text after the colon. Leave it out while the person still has to choose one. */
  readonly answer?: string;
  /** A small round picture before the answer. Only the `filter` of a MessageSearchItem shows it. */
  readonly avatar?: string;
  /** The small icon of a channel before the answer, such as `text`. Only the `filter` of a MessageSearchItem shows it. */
  readonly icon?: IconName;
}

export interface MessageSearchProps extends Omit<ComponentProps<'input'>, 'size' | 'value' | 'type'> {
  /** The filters already chosen, as pills before the text. */
  filters?: readonly MessageSearchFilter[];
  /** Called by the cross, which already empties the text. Empty your `filters` here. */
  onClear?: () => void;
  /** A MessageSearchPopout, drawn under the box for as long as you pass it. */
  children?: ReactNode;
}

const TOKEN_CLASS = 'inline-flex h-[26px] items-center border border-dc-border-muted bg-dc-background-surface-highest px-1 leading-[normal]';

export function MessageSearch({ filters = [], placeholder = 'Search', defaultValue = '', className, onChange, onClear, children, ...props }: MessageSearchProps) {
  const [text, setText] = useState(String(defaultValue));
  const editor = useRef<HTMLDivElement>(null);
  const isEmpty = text === '' && filters.length === 0;
  useLayoutEffect(() => {
    const row = editor.current;
    if (row) row.scrollLeft = row.scrollWidth;
  }, [filters, text]);

  return (
    <div className={cn('relative w-61 min-w-16 font-dc in-data-discord-channel-toolbar:ml-1', className)}>
      <div className="flex h-8 items-center rounded-[8px] border border-dc-input-border bg-dc-input-background text-[14px]/[22px] font-medium text-dc-input-text">
        <div ref={editor} className="flex min-w-0 flex-1 items-center gap-[5px] overflow-x-auto overflow-y-hidden px-1.5 [scrollbar-width:none]">
          {filters.map(({ name, answer }) => (
            <span key={`${name}:${answer}`} className="relative -top-px inline-flex shrink-0 text-dc-text-strong">
              <span className={cn(TOKEN_CLASS, 'rounded-l-[4px] font-semibold', answer && 'border-r-0')}>{name}:</span>
              {answer && <span className={cn(TOKEN_CLASS, '-ml-0.5 rounded-r-[4px] border-l-0 pl-0 whitespace-pre')}>{` ${answer}`}</span>}
            </span>
          ))}
          <input
            role="searchbox"
            aria-label={placeholder}
            placeholder={isEmpty ? placeholder : undefined}
            value={text}
            className={cn('min-w-6 flex-1 bg-transparent text-ellipsis outline-none placeholder:text-dc-input-placeholder-text', isEmpty && 'pl-0.5')}
            onChange={(event) => {
              setText(event.currentTarget.value);
              onChange?.(event);
            }}
            {...props}
          />
        </div>
        {isEmpty ? (
          <Icon name="magnifying-glass" size={16} className="mx-1 shrink-0 text-dc-input-icon" />
        ) : (
          <button
            type="button"
            aria-label="Clear"
            disabled={props.disabled || props.readOnly}
            className="dc-focus-ring mx-1 shrink-0 rounded-[4px] text-dc-interactive-text enabled:cursor-pointer enabled:hover:text-dc-interactive-text-hover enabled:active:text-dc-interactive-text-active"
            onClick={() => {
              setText('');
              onClear?.();
            }}
          >
            <Icon name="x-small" size={16} />
          </button>
        )}
      </div>
      {children && <div className="absolute top-full right-0 z-10 mt-2">{children}</div>}
    </div>
  );
}

/** The suggestions. Children are MessageSearchGroups. */
export function MessageSearchPopout({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('dc-scrollbar-thin max-h-[calc(100vh-160px)] w-[356px] overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high px-2 py-3 font-dc text-[14px]/[18px] text-dc-text shadow-dc-high', className)} {...props} />;
}

export interface MessageSearchGroupProps {
  /** The small heading, such as `Filters`, `From User` or `History`. */
  label?: string;
  /** Called by the trash can beside the label, for the search history. It is shown only when this and `label` are set. */
  onClear?: () => void;
  /** The MessageSearchItems of the group. */
  children: ReactNode;
}

export function MessageSearchGroup({ label, onClear, children }: MessageSearchGroupProps) {
  return (
    <section className="grid gap-1 not-first:mt-2 not-first:before:-mx-2 not-first:before:mb-1 not-first:before:h-px not-first:before:bg-dc-border-subtle">
      {label && (
        <div className="flex min-h-[29px] items-center justify-between px-2 py-1">
          <h2 className="text-[12px]/[16px] font-semibold text-dc-text-subtle">{label}</h2>
          {onClear && (
            <Tooltip label="Clear Search History" side="left">
              <button type="button" aria-label="Clear Search History" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-subtle hover:text-dc-text-strong" onClick={onClear}>
                <Icon name="trash" size={18} />
              </button>
            </Tooltip>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export interface MessageSearchItemProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** An icon at the start of the row. */
  icon?: IconName;
  /** The URL of a round picture at the start of the row, for a person. */
  avatar?: string;
  /** The main text: what a filter does, the name of a person, or an earlier search. */
  label?: string;
  /** The line under the label. A filter is written as `from: user`. With an `avatar` it is the username, after the label. */
  subtext?: string | MessageSearchFilter;
  /** A filter of an earlier search, as a pill before the label. */
  filter?: MessageSearchFilter;
  /** Keeps the background on, for the row the arrow keys are on. */
  selected?: boolean;
}

export function MessageSearchItem({ icon, avatar, label, subtext, filter, selected, className, ...props }: MessageSearchItemProps) {
  return (
    <button type="button" className={cn('dc-focus-ring w-full cursor-pointer overflow-hidden rounded-[8px] text-left font-medium hover:bg-dc-background-mod-subtle', selected && 'bg-dc-background-mod-subtle', className)} {...props}>
      <span className="flex items-center mask-[linear-gradient(to_right,#000_90%,transparent)] px-2 py-1 whitespace-nowrap *:shrink-0">
        {icon && <Icon name={icon} size={20} className="mr-2 text-dc-text-muted" />}
        {avatar && <img className="mr-2 size-5 rounded-full object-cover" src={avatar} alt="" />}
        {filter && (
          <span className="mr-2 flex font-semibold text-dc-text-strong *:bg-dc-background-mod-strong *:py-[3px]">
            <span className="rounded-l-[4px] pr-0.5 pl-1.5">{filter.name}:</span>
            <span className={cn('flex items-center gap-1 rounded-r-[4px] pr-1.5 pl-0.5', filter.icon && 'gap-0.5')}>
              {filter.icon && <Icon name={filter.icon} size={16} className="text-dc-text" />}
              {filter.avatar && <img className="size-4 rounded-full object-cover" src={filter.avatar} alt="" />}
              {filter.answer}
            </span>
          </span>
        )}
        <span className={cn(avatar && 'flex gap-1')}>
          <span className={cn('block text-dc-text-strong', avatar && 'font-semibold text-dc-text', (filter || icon === 'magnifying-glass') && 'font-semibold')}>{label}</span>
          {subtext && <span className={cn('block text-dc-text-muted', avatar && 'text-dc-text-subtle')}>{typeof subtext === 'string' ? subtext : <><span className="mr-1 font-semibold text-dc-text-subtle">{subtext.name}:</span>{subtext.answer}</>}</span>}
        </span>
      </span>
    </button>
  );
}
