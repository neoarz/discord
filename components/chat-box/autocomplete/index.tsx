import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { cn, moveFocus } from '#utils';
import { Avatar, type Status } from '#components/avatar';
import { ChannelIcon, type ChannelType } from '#components/channel-icon';
import { Emoji } from '#components/emoji';
import { RoleCircleOutlined } from '#components/role-circle';

export { AutocompleteGif, AutocompleteGifs, type AutocompleteGifProps, type AutocompleteGifsProps } from './autocomplete-gifs';
export { AutocompleteMessage, type AutocompleteMessageProps } from './autocomplete-message';
export { AutocompleteCommand, AutocompleteCommandBrowser, type AutocompleteCommandBrowserProps, type AutocompleteCommandGroup, type AutocompleteCommandOption, type AutocompleteCommandProps } from './autocomplete-commands';

export interface AutocompleteProps extends ComponentProps<'div'> {
  /** The accessible name of the list, such as `Members`. It is not drawn. */
  label?: string;
}

/** The list above the message box. Put titles and options in it. */
export function Autocomplete({ label = 'Suggestions', className, ...props }: AutocompleteProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    moveFocus(event, '[role="option"]');
  }

  return (
    <div
      role="listbox"
      aria-label={label}
      className={cn('dc-scrollbar-thin flex max-h-[490px] flex-col overflow-y-auto rounded-[5px] bg-dc-background-surface-high pb-2 font-dc whitespace-nowrap shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className)}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export interface AutocompleteTitleProps {
  /** What the options below are, such as `Members`. */
  children: string;
  /** What you typed, with its first character, such as `#ga`. The title then reads `Text channels matching #ga`. */
  query?: ReactNode;
}

export function AutocompleteTitle({ children, query }: AutocompleteTitleProps) {
  return (
    <h3 className="shrink-0 px-2 py-3 text-[14px]/[calc(4/3)] font-medium text-dc-interactive-text *:font-semibold *:text-dc-text-subtle">
      {children}{query && <> matching {query}</>}
    </h3>
  );
}

const ROW_CLASS = 'dc-focus-ring mx-2 block shrink-0 cursor-pointer rounded-[3px] p-2 text-left -outline-offset-2 dc-hover:bg-dc-interactive-background-hover aria-selected:bg-dc-interactive-background-hover';

export interface AutocompleteOptionProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The name of the suggestion, such as `neo`, `game-night` or `:game_die:`. */
  children: ReactNode;
  /** Small text at the right end: a username, a category or a server. */
  description?: string;
  /** A small second line below the name, such as `Similar to: wave`. */
  subtext?: ReactNode;
  /** The URL of a round picture at the start, for a person. */
  avatar?: string;
  /** The dot on the `avatar`. Without an `avatar` it is not drawn. */
  status?: Status;
  /** The icon of a channel at the start. Not drawn with an `avatar`. */
  channelType?: ChannelType;
  /** An emoji at the start, in a lower row. Not drawn with an `avatar` or `channelType`. */
  emoji?: string;
  /** The color of a role, for the name or for the dot of `roleDot`. */
  roleColor?: string;
  /** Puts `roleColor` in a dot before the name, and leaves the name in the normal color. */
  roleDot?: boolean;
  /** Any other picture at the start, such as a small Sticker. Only drawn without `avatar`, `channelType` and `emoji`. */
  image?: ReactNode;
  /** Fills the row, for the suggestion that Enter would choose. Only one row should have it. */
  selected?: boolean;
}

export function AutocompleteOption({ children, description, subtext, avatar, status, channelType, emoji, roleColor, roleDot, image, selected = false, className, ...props }: AutocompleteOptionProps) {
  const start = avatar ? <Avatar src={avatar} size={24} status={status} />
    : channelType ? <ChannelIcon type={channelType} size={16} className="text-dc-interactive-text" />
    : emoji ? <Emoji value={emoji} className="mb-[3px] block size-5" />
    : image;
  return (
    <button type="button" role="option" aria-selected={selected} className={cn(ROW_CLASS, (emoji || image) && 'py-1', className)} {...props}>
      <span className="flex min-h-4 items-center text-dc-interactive-text">
        {start && <span className="mr-2 shrink-0">{start}</span>}
        <span className="min-w-[10ch] shrink truncate">
          <span className="block truncate text-[16px]/[20px] text-dc-interactive-text-active" style={{ color: roleDot ? undefined : roleColor }}>
            {roleDot && <RoleCircleOutlined color={roleColor} className="mr-1" />}
            {children}
          </span>
          {subtext && <span className="mt-0.5 block truncate text-[12px]/[16px]">{subtext}</span>}
        </span>
        {description && <span className="ml-4 min-w-[10ch] shrink-0 grow basis-[10ch] truncate text-right text-[12px]/[16px]">{description}</span>}
      </span>
    </button>
  );
}

export interface AutocompleteNitroOfferProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** How many more emoji match. */
  count: number;
  /** The URLs of these emoji. The first three are drawn. */
  emoji: readonly string[];
  /** Fills the row, for the suggestion that Enter would choose. */
  selected?: boolean;
}

export function AutocompleteNitroOffer({ count, emoji, selected = false, className, ...props }: AutocompleteNitroOfferProps) {
  return (
    <button type="button" role="option" aria-selected={selected} className={cn(ROW_CLASS, className)} {...props}>
      <span className="-my-1 flex items-center">
        <span className="min-w-[10ch] truncate text-[16px]/[20px] text-dc-interactive-text-active">Get {count} more matching emoji with Nitro</span>
        <span className="ml-4 flex shrink-0">
          {emoji.slice(0, 3).map((src) => (
            <span key={src} className="flex size-6 items-center justify-center rounded-full bg-dc-background-base-lowest not-last:mask-[radial-gradient(circle_14px_at_32px_50%,transparent_13.5px,black_14px)]">
              <img className="size-4 object-contain" src={src} alt="" />
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}

export function AutocompleteDivider() {
  return <div className="mx-4 my-2 h-px shrink-0 bg-dc-border-subtle" />;
}

const PLACEHOLDER_WIDTHS = [96, 72, 112, 64, 88] as const;

export function AutocompleteLoading() {
  return (
    <div aria-busy="true">
      {PLACEHOLDER_WIDTHS.map((width) => (
        <div key={width} className="p-2"><div className="mt-2 h-4 rounded-[16px] bg-dc-background-base-low" style={{ width }} /></div>
      ))}
    </div>
  );
}
