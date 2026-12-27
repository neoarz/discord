import { useRef, useState, type ComponentProps } from 'react';
import { cn, moveFocus } from '#utils';
import type { User } from '#components/avatar';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { AutocompleteMessage } from './autocomplete-message';

export interface AutocompleteCommandOption {
  /** The name of the option, in a small box after the command. */
  readonly name: string;
  /** Shows the name. Options without it are only counted, as `+1 optional`. */
  readonly required?: boolean;
}

export interface AutocompleteCommandProps extends Omit<ComponentProps<'button'>, 'name' | 'children'> {
  /** The name of the command, without the slash. */
  name: string;
  /** What the command does, in one line below the name. */
  description: string;
  /** What you can fill in. They show while you point at the command, or while it is `selected`. */
  options?: readonly AutocompleteCommandOption[];
  /** The app the command belongs to: a picture at the start and the name at the end. Without it the end says Built-In. */
  user?: User;
  /** Hides the picture of the app, for a list where the app is already the heading. */
  compact?: boolean;
  /** Fills the row and shows the options, for the command that Enter would choose. */
  selected?: boolean;
}

export function AutocompleteCommand({ name, description, options = [], user, compact, selected = false, className, ...props }: AutocompleteCommandProps) {
  const required = options.filter((option) => option.required);
  const optionalCount = options.length - required.length;
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      className={cn('group/command dc-focus-ring mx-2 block shrink-0 cursor-pointer rounded-[3px] p-2 text-left -outline-offset-2 dc-hover:bg-dc-interactive-background-hover aria-selected:bg-dc-interactive-background-hover', className)}
      {...props}
    >
      <span className="flex h-10 items-center text-dc-interactive-text">
        {!compact && <AutocompleteCommandImage user={user} className={cn('mt-1 mr-4 size-8 self-start', user && 'rounded-full object-cover')} />}
        <span className="flex min-w-0 grow flex-col overflow-hidden">
          <span className="flex items-center">
            <span className="shrink-0 truncate text-[16px]/[20px] font-medium text-dc-interactive-text-active">/{name}</span>
            {options.length > 0 && (
              <span className="hidden items-center group-aria-selected/command:flex group-dc-hover/command:flex">
                {required.map((option) => <span key={option.name} className="ml-2 rounded-[4px] bg-dc-primary-800 px-1 text-[14px]/[18px] text-dc-text-strong dc-light:bg-dc-primary-300">{option.name}</span>)}
                {optionalCount > 0 && <span className="ml-2 border-l border-dc-border-subtle pl-2 text-[14px]/[18px] text-dc-text-muted">+{optionalCount} optional</span>}
              </span>
            )}
          </span>
          <span className="mt-1 truncate text-[12px]/[16px]">{description}</span>
        </span>
        <span className="ml-4 max-w-2/5 shrink-0 truncate text-right text-[12px]/[16px]">{user?.name ?? 'Built-In'}</span>
      </span>
    </button>
  );
}

export interface AutocompleteCommandGroup {
  /** The app. Leave it out for the commands of Discord itself, which are named Built-In. */
  readonly user?: User;
  /** A Frequently Used group with a clock. Give each command its own `user` for the app picture and name. */
  readonly frequent?: boolean;
  /** The commands below the name of the app. An empty list says that you may not use any. */
  readonly commands: readonly Pick<AutocompleteCommandProps, 'name' | 'description' | 'options' | 'user'>[];
  /** Draws gray bars below the commands while more of them load. */
  readonly loading?: boolean;
}

export interface AutocompleteCommandBrowserProps {
  /** One group per app, in order. */
  groups: readonly AutocompleteCommandGroup[];
  /** The app that is marked at the left while all commands show, counted from 0. A click on an app shows only its commands, and a second click shows all again. */
  defaultSelectedIndex?: number;
  /** Classes for the outside. */
  className?: string;
  /** Called when a command is clicked, with its name without the slash and its app. */
  onSelect?: (name: string, user?: User) => void;
}

export function AutocompleteCommandBrowser({ groups, defaultSelectedIndex = 0, className, onSelect }: AutocompleteCommandBrowserProps) {
  const [filteredIndex, setFilteredIndex] = useState<number>();
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(defaultSelectedIndex);
  const selectedIndex = filteredIndex ?? activeIndex;
  const shown = filteredIndex === undefined ? groups : groups.slice(filteredIndex, filteredIndex + 1);

  function filter(index: number) {
    setFilteredIndex(index === filteredIndex ? undefined : index);
    setActiveIndex(0);
    listRef.current?.scrollTo(0, 0);
  }

  function trackGroup() {
    const list = listRef.current;
    if (!list || filteredIndex !== undefined) return;
    const top = list.getBoundingClientRect().top + 20;
    const active = Array.from(list.children).findLastIndex((group) => group.getBoundingClientRect().top <= top);
    setActiveIndex(Math.max(0, active));
  }

  return (
    <div className={cn('flex h-[420px] overflow-hidden rounded-[5px] bg-dc-background-surface-high font-dc whitespace-nowrap shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className)}>
      <div className="w-12 shrink-0 overflow-y-auto bg-dc-background-base-lowest px-2 pt-4 [scrollbar-width:none]">
        {groups.map(({ user, frequent }, index) => (
          <div key={groupName(user, frequent)}>
            {!user && !frequent && index > 0 && <hr className="my-2 border-dc-border-subtle" />}
            <Tooltip label={groupName(user, frequent)} side="right">
              <button
                type="button"
                aria-label={groupName(user, frequent)}
                aria-pressed={index === selectedIndex}
                className={cn('dc-focus-ring mb-2 flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-[16px] transition-[border-radius] duration-150 hover:rounded-[10px] aria-pressed:rounded-[10px]', !user && 'rounded-[8px] text-dc-interactive-text hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover aria-pressed:bg-dc-background-base-low aria-pressed:text-dc-interactive-text-active dc-light:aria-pressed:text-dc-primary-500')}
                onClick={() => filter(index)}
              >
                <AutocompleteCommandImage user={user} frequent={frequent} className={user ? 'size-8' : 'size-6'} />
              </button>
            </Tooltip>
          </div>
        ))}
      </div>
      <div ref={listRef} onScroll={trackGroup} role="listbox" aria-label="Commands" className="dc-scrollbar-thin min-w-0 flex-1 overflow-y-auto py-2 pl-2" onKeyDown={(event) => moveFocus(event, '[role="option"]')}>
        {shown.map(({ user, frequent, commands, loading }) => (
          <div key={groupName(user, frequent)} role="group" aria-label={groupName(user, frequent)} className="mb-4 last:mb-0">
            <h3 className="sticky -top-2 z-1 flex h-8 items-center gap-1 bg-dc-background-surface-high px-2 text-[14px]/[18px] font-semibold text-dc-text">
              <AutocompleteCommandImage user={user} frequent={frequent} className={cn('size-4 text-dc-interactive-text', user && 'rounded-full')} />
              {groupName(user, frequent)}
            </h3>
            {commands.map((command) => {
              const app = command.user ?? user;
              return <AutocompleteCommand key={`${app?.name}:${command.name}`} {...command} user={app} compact={!frequent} className="mx-0 w-full" onClick={() => onSelect?.(command.name, app)} />;
            })}
            {loading && LOADING_WIDTHS.map(([name, description, source]) => (
              <div key={name} aria-hidden className="flex h-14 items-center p-2 *:rounded-[16px]">
                <span className="flex min-w-0 grow flex-col gap-2 *:h-4 *:rounded-[16px]">
                  <span className="bg-dc-background-mod-strong" style={{ maxWidth: name }} />
                  <span className="bg-dc-background-base-low" style={{ maxWidth: description }} />
                </span>
                <span className="ml-4 h-4 shrink-0 bg-dc-background-base-low" style={{ width: source }} />
              </div>
            ))}
            {commands.length === 0 && !loading && <AutocompleteMessage className="h-[340px]">You don't have permission to use any commands from <strong className="font-bold">{groupName(user, frequent)}</strong></AutocompleteMessage>}
          </div>
        ))}
      </div>
    </div>
  );
}

const LOADING_WIDTHS = [[96, 420, 72], [72, 260, 54], [112, 340, 88]] as const;

function groupName(user: User | undefined, frequent?: boolean): string {
  return frequent ? 'Frequently Used' : user?.name ?? 'Built-In';
}

function AutocompleteCommandImage({ user, frequent, className }: { user?: User; frequent?: boolean; className: string }) {
  if (user) return <img className={cn('shrink-0 rounded-[inherit] object-cover', className)} src={user.avatar} alt="" />;
  return <Icon name={frequent ? 'clock' : 'slash-box'} className={cn('shrink-0', className)} />;
}
