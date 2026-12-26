import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { AppSelectError, type AppSelectProps } from '#components/app-select';
import { Avatar, type Status } from '#components/avatar';
import { ButtonAppDots } from '#components/button';
import { ChannelIcon, type ChannelType } from '#components/channel-icon';
import { Checkbox } from '#components/checkbox';
import { Icon, IconCircleCheck } from '#components/icon';
import { Spinner } from '#components/spinner';
import { TEXT_INPUT_BOX_CLASS } from '#components/text-input';
import { useAppSelectPopover } from './app-select-popover';

export interface AppSelectSearchOption {
  /** Tells the options apart. Without it the `label` is used, so two people with the same name need it. */
  readonly value?: string;
  /** The name of the person, the role or the channel, without `@` or `#`. */
  readonly label: string;
  /** For a person: the URL of the picture. */
  readonly avatar?: string;
  /** For a person: the dot on the `avatar`. It is not drawn in the field with `multiple`. */
  readonly status?: Status;
  /** For a person: the username in gray after the name. The search finds it too. */
  readonly username?: string;
  /** For a role: any CSS color for its shield. */
  readonly roleColor?: string;
  /** For a role: the URL of its own icon, in place of the shield. */
  readonly roleIcon?: string;
  /** For a role: how many members have it, after the name. */
  readonly memberCount?: number;
  /** For a channel: the icon of its type. */
  readonly channelType?: ChannelType;
}

export interface AppSelectSearchProps extends Pick<AppSelectProps, 'value' | 'defaultValue' | 'multiple' | 'placeholder' | 'open' | 'loading' | 'error' | 'disabled' | 'onChange' | 'aria-labelledby' | 'className'> {
  /** The people, roles or channels. A menu can mix people and roles. */
  options: readonly AppSelectSearchOption[];
  /** Shows moving dots in place of the options, while you look for them. */
  optionsLoading?: boolean;
  /** Called with the text someone types. The menu already filters `options` by it, so you only need this to load others. */
  onSearch?: (query: string) => void;
}

const ROW_ICON = 24;
const TAG_ICON = 16;

export function AppSelectSearch({ options, value, defaultValue = [], multiple = false, placeholder = 'Make a selection', open, optionsLoading, loading, error, disabled, onChange, onSearch, 'aria-labelledby': labelId, className }: AppSelectSearchProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue].flat());
  const [isOpened, setIsOpened] = useState(false);
  const [query, setQuery] = useState<string>();
  const [highlighted, setHighlighted] = useState<string>();
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const values = value === undefined ? picked : [value].flat();
  const selected = options.filter((option) => values.includes(optionValue(option)));
  const [single] = multiple ? [] : selected;
  const isShown = open || (isOpened && !disabled);
  const shown = options.filter((option) => matches(option, query));
  const highlightedIndex = shown.findIndex((option) => optionValue(option) === highlighted);
  const optionId = (index: number) => `${id}-option-${index}`;
  useAppSelectPopover(fieldRef, listRef, isShown && !open);

  useEffect(() => {
    if (!isOpened) return;
    const onPointerDown = ({ target }: PointerEvent) => !(target instanceof Node && ref.current?.contains(target)) && close();
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpened]);

  function openList() {
    if (disabled || isOpened) return;
    setIsOpened(true);
    setHighlighted(selected.map(optionValue).at(-1) ?? options.map(optionValue)[0]);
  }

  function close() {
    setIsOpened(false);
    setQuery(undefined);
  }

  function search(text: string) {
    openList();
    setQuery(text);
    setHighlighted(options.filter((option) => matches(option, text)).map(optionValue)[0]);
    onSearch?.(text);
  }

  function change(next: readonly string[]) {
    setPicked(next);
    onChange?.(next);
  }

  function pick(option: string) {
    if (disabled) return;
    inputRef.current?.focus();
    if (!multiple) {
      change([option]);
      close();
      return;
    }
    change(values.includes(option) ? values.filter((other) => other !== option) : [...values, option]);
    setQuery(undefined);
  }

  function move(step: number) {
    const next = (highlightedIndex + step + shown.length) % shown.length;
    setHighlighted(shown.map(optionValue)[next]);
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && multiple && !query) fieldRef.current?.querySelector<HTMLElement>('[data-tag]:last-of-type')?.focus();
    if (event.key === 'Enter' && isOpened && highlighted !== undefined && highlightedIndex >= 0) {
      event.preventDefault();
      pick(highlighted);
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    if (isOpened) move(event.key === 'ArrowDown' ? 1 : -1);
    else openList();
  }

  /** Also keeps a modal around the field open. */
  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isOpened) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  const isPlaceholderShown = selected.length === 0 || (multiple && isShown);
  return (
    <div
      ref={ref}
      onKeyDown={closeOnEscape}
      onBlur={({ currentTarget, relatedTarget }) => relatedTarget && !currentTarget.contains(relatedTarget) && close()}
      className={cn('relative w-[400px] max-w-full min-w-0 text-[16px]/[20px] in-data-discord-app-field:w-full', className)}
    >
      <div
        ref={fieldRef}
        className={cn(TEXT_INPUT_BOX_CLASS, 'min-h-10 cursor-pointer gap-1 pr-2', disabled && 'cursor-not-allowed')}
        onMouseDown={(event) => {
          if (disabled || event.target instanceof HTMLInputElement) return;
          event.preventDefault();
          inputRef.current?.focus();
        }}
        onClick={openList}
      >
        <div className={cn('min-w-0 flex-1', multiple ? 'pb-1.5 pl-1.5' : 'flex items-center gap-2 py-2 pl-3')}>
          {single && <OptionPicture option={single} size={ROW_ICON} />}
          {multiple && selected.map((option) => <SelectedTag key={optionValue(option)} option={option} disabled={disabled} onRemove={() => pick(optionValue(option))} />)}
          <input
            ref={inputRef}
            role="combobox"
            aria-labelledby={labelId}
            aria-label={labelId ? undefined : placeholder}
            aria-autocomplete="list"
            aria-expanded={isShown}
            aria-controls={`${id}-list`}
            aria-activedescendant={isShown && highlightedIndex >= 0 ? optionId(highlightedIndex) : undefined}
            aria-busy={loading}
            disabled={disabled}
            autoComplete="off"
            placeholder={isPlaceholderShown ? placeholder : undefined}
            value={query ?? (isOpened ? '' : (single?.label ?? ''))}
            className={cn('cursor-pointer border-0 bg-transparent p-0 font-normal text-inherit outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100 disabled:cursor-not-allowed', multiple ? 'mt-1 ml-1 h-8 max-w-full' : 'min-w-0 flex-1 truncate', multiple && !isPlaceholderShown && 'w-0 opacity-0')}
            style={multiple && isPlaceholderShown ? { width: `${Math.max(placeholder.length, query?.length ?? 0)}ch` } : undefined}
            onChange={({ currentTarget }) => search(currentTarget.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        {loading ? <ButtonAppDots /> : (
          <span className="flex shrink-0 items-center gap-1 text-dc-text">
            {!multiple && (query || single) && (
              <button
                type="button"
                aria-label="Clear"
                disabled={disabled}
                className="dc-focus-ring cursor-pointer rounded-[4px] disabled:cursor-not-allowed"
                onClick={(event) => {
                  event.stopPropagation();
                  change([]);
                  setQuery(undefined);
                  openList();
                }}
              >
                <Icon name="x-small" size={16} />
              </button>
            )}
            <button
              type="button"
              aria-label={isShown ? 'Close' : 'Open'}
              disabled={disabled}
              className="dc-focus-ring cursor-pointer rounded-[4px] disabled:cursor-not-allowed"
              onClick={(event) => {
                event.stopPropagation();
                if (isOpened) close();
                else openList();
              }}
            >
              <Icon name={isShown ? 'chevron-small-up' : 'chevron-small-down'} size={18} />
            </button>
          </span>
        )}
      </div>
      {isShown && (
        <div
          ref={listRef}
          id={`${id}-list`}
          popover={open ? undefined : 'manual'}
          role="listbox"
          aria-label={placeholder}
          aria-multiselectable={multiple}
          className={cn('dc-scrollbar-thin max-h-[220px] overflow-x-hidden overflow-y-auto rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-0 text-dc-text-subtle', open ? 'relative mt-2' : 'fixed inset-auto m-0')}
        >
          {optionsLoading ? <div className="flex h-10 items-center justify-center"><Spinner type="pulsing-ellipsis" /></div>
            : shown.length === 0 ? <p className="p-3 text-center text-[16px]/[20px] text-dc-text-muted">No results found</p>
            : shown.map((option, index) => (
              <OptionRow key={optionValue(option)} id={optionId(index)} option={option} multiple={multiple} isSelected={selected.includes(option)} isHighlighted={isOpened && index === highlightedIndex} onPick={() => pick(optionValue(option))} />
            ))}
        </div>
      )}
      {error && <AppSelectError>{error}</AppSelectError>}
    </div>
  );
}

function optionValue({ value, label }: AppSelectSearchOption): string {
  return value ?? label;
}

function matches({ label, username }: AppSelectSearchOption, query = ''): boolean {
  const text = query.trim().toLowerCase();
  return [label, username].some((name) => name?.toLowerCase().includes(text));
}

function OptionPicture({ option: { avatar, status, roleColor, roleIcon, channelType }, size }: { option: AppSelectSearchOption; size: number }): ReactNode {
  if (avatar) return <Avatar src={avatar} size={size} status={size === ROW_ICON ? status : undefined} />;
  if (channelType) return <ChannelIcon type={channelType} size={size} className="text-current" />;
  if (roleIcon) return <img className="shrink-0 object-contain" style={{ width: size, height: size }} src={roleIcon} alt="" />;
  return <Icon name="shield-user" size={size} className="shrink-0" style={{ color: roleColor ?? '#99aab5' }} />;
}

function SelectedTag({ option, disabled, onRemove }: { option: AppSelectSearchOption; disabled?: boolean; onRemove: () => void }) {
  return (
    <button
      type="button"
      data-tag
      disabled={disabled}
      className="dc-focus-ring mt-1 mr-1.5 inline-flex max-w-full cursor-pointer items-center rounded-[4px] border border-dc-border-muted bg-dc-background-base-low px-2 py-1 align-middle text-[14px]/[20px] font-medium text-dc-interactive-text-active disabled:cursor-not-allowed"
      onClick={(event) => {
        event.stopPropagation();
        onRemove();
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Backspace' && event.key !== 'Delete') return;
        event.preventDefault();
        onRemove();
      }}
    >
      <span className="mr-2 flex"><OptionPicture option={option} size={TAG_ICON} /></span>
      <span className="truncate">{option.label}</span>
      <span className="sr-only">Remove</span>
      <Icon name="x-small" size={16} className="ml-2 shrink-0 text-dc-interactive-text" />
    </button>
  );
}

interface OptionRowProps {
  id: string;
  option: AppSelectSearchOption;
  multiple: boolean;
  isSelected: boolean;
  /** Enter picks it. */
  isHighlighted: boolean;
  onPick: () => void;
}

function OptionRow({ id, option, multiple, isSelected, isHighlighted, onPick }: OptionRowProps) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={isSelected}
      data-discord-hovered={isHighlighted || undefined}
      className={cn('flex h-11 cursor-pointer items-center p-3 dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover', isSelected && 'font-medium text-dc-text', isSelected && !multiple && 'bg-dc-interactive-background-selected! text-dc-interactive-text-active!')}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onPick}
    >
      <span className="mr-2 flex shrink-0"><OptionPicture option={option} size={ROW_ICON} /></span>
      <span className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden leading-[1.2] whitespace-nowrap">
        {option.label}
        {option.username && <span className="text-dc-text-muted">{option.username}</span>}
        {option.memberCount !== undefined && <span className="flex items-center text-dc-text-muted"><Icon name="user" size={18} /><span className="mx-1">{option.memberCount}</span></span>}
      </span>
      {multiple && <span inert className="shrink-0"><Checkbox checked={isSelected} readOnly /></span>}
      {isSelected && !multiple && <IconCircleCheck size={24} className="shrink-0 text-dc-brand-500" />}
    </div>
  );
}
