import { Fragment, useEffect, useLayoutEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';
import { cn } from '#utils';
import { AvatarPile } from '#components/avatar-pile';
import { Avatar, type Status, type User } from '#components/avatar';
import { Button } from '#components/button';
import { ChannelIcon, type ChannelType } from '#components/channel-icon';
import { Icon, type IconName } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';
import arrow from '#assets/quick-switcher-arrow.svg';
import firstArrow from '#assets/quick-switcher-arrow-1.svg';
import secondArrow from '#assets/quick-switcher-arrow-2.svg';

type ChannelItemType = Extract<ChannelType, 'text' | 'voice' | 'stage' | 'forum' | 'media' | 'announcements' | 'rules' | 'app' | 'thread'>;

const PLATFORM_ICONS = { desktop: 'screen', mobile: 'mobile-phone', console: 'game-controller', roblox: 'roblox-neutral' } as const;
const PLATFORM_ORDER = ['desktop', 'mobile', 'console', 'roblox'] as const;

export interface QuickSwitcherItem {
  /** Tells the items apart. Each one needs its own. */
  readonly id: string;
  /** What it is. It sets the icon, and which symbol finds it. */
  readonly type: ChannelItemType | 'server' | 'user' | 'group' | 'game' | 'page';
  /** The name of the channel, person, server or game. Typing searches in it. */
  readonly name: string;
  /** Other words that find it. */
  readonly keywords?: readonly string[];
  /** Small text after the name: the category of a channel, or the username of a person. Servers say "Server" and games "Game Profile" without it. */
  readonly note?: string;
  /** Text on the right, such as the server of a channel. */
  readonly detail?: string;
  /** The URL of an avatar, a server icon or a game icon. Without one, an icon for the `type` is drawn, or the initials of a server. */
  readonly image?: string;
  /** The icon of a `page`, such as `shop`, `quests`, `nitro-wheel` or `settings`. */
  readonly icon?: IconName;
  /** The dot on the avatar of a person, or `online` for a group with somebody online. It needs `image`. */
  readonly status?: Status;
  /** Draws a phone in place of the dot, for someone who is `online` there. */
  readonly mobile?: boolean;
  /** Only some people see this channel. Adds a lock to its icon. */
  readonly private?: boolean;
  /** Shows a warning on the channel icon. */
  readonly ageRestricted?: boolean;
  /** Shows the icon of a spoiler channel. */
  readonly spoiler?: boolean;
  /** Makes the name brighter. */
  readonly unread?: boolean;
  /** The number in a red badge after the name. */
  readonly mentionCount?: number;
  /** The people in a voice channel, as small avatars after the name. At most four are drawn. */
  readonly voiceUsers?: readonly User[];
  /** Where you can play a game, as icons on the right. With `roblox`, the others are hidden. */
  readonly platforms?: readonly (keyof typeof PLATFORM_ICONS)[];
}

export interface QuickSwitcherProps {
  /** Everything that can be found. */
  items: readonly QuickSwitcherItem[];
  /** The items shown before anything is typed, under "Previous Channels". */
  previous?: readonly QuickSwitcherItem[];
  /** Channels with drafts, most recent first. */
  drafts?: readonly QuickSwitcherItem[];
  /** Channels with mentions, most recent first. */
  mentionChannels?: readonly QuickSwitcherItem[];
  /** Other unread channels in the open server. */
  unread?: readonly QuickSwitcherItem[];
  /** Shows the first-use instructions and arrows above the switcher. */
  showTutorial?: boolean;
  /** The name of the open server, in the line above the results of an `@` search. It does not filter them. */
  serverName?: string;
  /** The text in the field at first. Start it with a symbol, such as `#`, to show one kind of result. */
  defaultQuery?: string;
  /** Puts the cursor in the field when it appears. */
  autoFocus?: boolean;
  /** Called with the item you click, or the marked one when you press Enter. */
  onSelect?: (item: QuickSwitcherItem) => void;
  /** Called by Alt+Enter instead of selecting the item. Discord opens its context menu. */
  onAltEnter?: (item: QuickSwitcherItem) => void;
  /** Called by Ctrl or Cmd with K or T, and by Escape with an empty field. */
  onDismiss?: () => void;
  /** Classes for the window. */
  className?: string;
}

/** A bare `#` leaves these out. */
const VOICE_TYPES: readonly string[] = ['voice', 'stage'];

const MODES = {
  '@': { type: 'user', header: 'Searching All Users', label: 'Usernames' },
  '#': { type: 'text', header: 'Searching Text Channels', label: 'Text Channels' },
  '!': { type: 'voice', header: 'Searching Voice Channels', label: 'Voice Channels' },
  '*': { type: 'server', header: 'Searching Servers', label: 'Servers' },
  $: { type: 'game', header: 'Searching Game Profiles', label: 'Game Profiles' },
} as const satisfies Record<string, { type: QuickSwitcherItem['type']; header: string; label: string }>;

const DEFAULT_NOTES: Readonly<Partial<Record<QuickSwitcherItem['type'], string>>> = { server: 'Server', game: 'Game Profile' };

const CONTROL_STEPS: Readonly<Record<string, number>> = { n: 1, p: -1 };

function isModeSymbol(symbol: string): symbol is keyof typeof MODES {
  return Object.hasOwn(MODES, symbol);
}

function searchType(type: QuickSwitcherItem['type']) {
  if (type === 'server' || type === 'user' || type === 'group' || type === 'game' || type === 'page') return type;
  return VOICE_TYPES.includes(type) ? 'voice' : 'text';
}

function initialGroups({ previous = [], drafts = [], mentionChannels = [], unread = [] }: QuickSwitcherProps) {
  const seen = new Set(previous.slice(0, 3).map((item) => item.id));
  const groups: { header: string; items: readonly QuickSwitcherItem[] }[] = [];
  function add(header: string, items: readonly QuickSwitcherItem[]) {
    const rows = items.filter(({ id }) => !seen.has(id));
    if (!rows.length) return;
    groups.push({ header, items: rows });
    for (const item of rows) seen.add(item.id);
  }
  add('Drafts', drafts);
  add('Mentions', mentionChannels);
  add('Unread Channels', unread);
  if (previous.length) groups.unshift({ header: 'Previous Channels', items: previous.slice(0, groups.length ? 3 : 7) });
  return groups;
}

function search(props: QuickSwitcherProps, query: string) {
  const { items, serverName } = props;
  const symbol = query.charAt(0);
  const mode = isModeSymbol(symbol) ? MODES[symbol] : undefined;
  const isGlobal = query.startsWith('@@');
  const text = (mode ? query.slice(isGlobal ? 2 : 1) : query).trim().toLowerCase();
  if (!mode && text === '') return initialGroups(props);
  const header = symbol === '@' && serverName && !isGlobal ? `Search friends and users in: ${serverName}` : mode?.header;
  const words = text.split(/\s+/);
  const isMatch = (word: string) => word.toLowerCase().includes(text);
  const rank = ({ name }: QuickSwitcherItem) => (name.toLowerCase().startsWith(text) ? 0 : isMatch(name) ? 1 : 2);
  const matches = items.filter(({ name, type, keywords = [], detail, note }) => {
    const kind = searchType(type);
    if (mode && mode.type !== kind && !(mode.type === 'text' && text && kind === 'voice')) return false;
    if (mode?.type === 'game' && !text) return false;
    if (isMatch(name) || keywords.some(isMatch)) return true;
    if (kind !== 'text' && kind !== 'voice') return false;
    const channel = name.toLowerCase();
    const remaining = words.filter((word) => !channel.includes(word));
    return remaining.length < words.length && remaining.every((word) => detail?.toLowerCase().includes(word) || note?.toLowerCase().includes(word));
  }).sort((a, b) => rank(a) - rank(b));
  if (mode) return [{ header, items: matches.slice(0, 100) }];
  const games = matches.filter((item) => item.type === 'game').slice(0, 3);
  const counts = new Map<string, number>();
  const limited = matches.filter(({ type }) => {
    if (type === 'game') return false;
    const kind = VOICE_TYPES.includes(type) ? 'text' : searchType(type);
    const count = (counts.get(kind) ?? 0) + 1;
    counts.set(kind, count);
    return count <= 5;
  });
  const results = counts.size === 1 && !games.length ? matches.slice(0, 100) : limited.concat(games);
  return results.length ? [{ header, items: results }] : [];
}

/** Discord's Ctrl+K window. Put it in a ModalLayer to open it over a page. */
export function QuickSwitcher(props: QuickSwitcherProps) {
  const { defaultQuery = '', autoFocus, onSelect, onAltEnter, onDismiss, showTutorial, className } = props;
  const [query, setQuery] = useState(defaultQuery);
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const tutorialRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const results: QuickSwitcherItem[] = [];
  const groups = search(props, query).map(({ header, items }) => {
    const start = results.length;
    results.push(...items);
    return { header, items, start };
  });
  const selected = Math.min(index, results.length - 1);
  const expanded = query !== '' && groups.length > 0;

  useLayoutEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query]);

  useLayoutEffect(() => {
    // `scrollIntoView` would move the page along with the list.
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && row) {
      const lowest = row.offsetTop + row.offsetHeight - list.clientHeight;
      list.scrollTop = Math.min(Math.max(list.scrollTop, lowest), row.offsetTop);
    }
    const tutorial = tutorialRef.current;
    if (!tutorial) return;
    const shift = expanded && row ? Math.min(250, row.getBoundingClientRect().top - tutorial.getBoundingClientRect().top - 109) : 0;
    tutorial.style.setProperty('--arrow-y', `${shift}px`);
  }, [selected, expanded, query, showTutorial]);

  useEffect(() => {
    if (!tutorialRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations = Array.from(tutorialRef.current.querySelectorAll('img'), (image) =>
      image.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(3px)' }], { duration: 410, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity }),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [showTutorial]);

  function handleKeyDown(event: KeyboardEvent) {
    const key = event.key.toLowerCase();
    if (key === 'escape' || ((key === 'k' || key === 't') && (event.ctrlKey || event.metaKey))) {
      if (key === 'escape' && !query && !onDismiss) return;
      event.preventDefault();
      event.stopPropagation();
      if (key === 'escape' && query) {
        setQuery('');
        setIndex(0);
      } else onDismiss?.();
      return;
    }
    const step = key === 'arrowdown' ? 1 : key === 'arrowup' ? -1 : event.ctrlKey && CONTROL_STEPS[key];
    if (step) {
      event.preventDefault();
      if (results.length) setIndex((selected + step + results.length) % results.length);
    }
    const item = results[selected];
    if (key === 'enter' && item) {
      event.preventDefault();
      if (event.altKey) onAltEnter?.(item);
      else onSelect?.(item);
    }
  }

  const panel = (
    <section
      aria-label="Quick Switcher"
      className={cn('w-full dc-scrollbar-thin max-h-full max-w-[680px] overflow-x-hidden overflow-y-auto rounded-[12px] border border-dc-border-subtle bg-dc-modal-background px-5 pt-5 pb-4 font-dc text-[16px]/[16px] text-dc-text shadow-dc-high', className)}
    >
      <input
        className="block h-[70px] w-full rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 text-[20px]/[24px] font-normal text-dc-text outline-none placeholder:text-dc-input-placeholder-text"
        role="combobox"
        aria-label="Quick Switcher"
        aria-expanded={expanded}
        aria-autocomplete="list"
        aria-controls={id}
        aria-activedescendant={expanded && selected >= 0 ? `${id}-${selected}` : undefined}
        placeholder="Where would you like to go?"
        spellCheck={false}
        // oxlint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        value={query}
        onChange={({ target }) => {
          setQuery(target.value);
          setIndex(0);
        }}
        onKeyDown={handleKeyDown}
      />
      <div className="h-[262px]">
        {groups.length > 0 && (
          <div
            ref={listRef}
            id={id}
            role="listbox"
            aria-label="Results"
            className="dc-scrollbar relative top-4 -mr-[17px] h-[236px] overflow-y-auto pb-2.5 [scrollbar-gutter:stable] [&::-webkit-scrollbar-track]:bg-dc-background-mod-normal"
          >
            {groups.map(({ header, items, start }) => (
              <Fragment key={header ?? 'results'}>
                {header && <div className="flex h-[34px] items-baseline overflow-hidden px-2.5 text-[14px]/[30px] font-medium tracking-[0.025em] text-dc-interactive-text"><span className="mt-1">{header}</span></div>}
                {items.map((item, i) => (
                  <Result key={item.id} id={`${id}-${start + i}`} item={item} selected={start + i === selected} onHover={() => setIndex(start + i)} onClick={() => onSelect?.(item)} />
                ))}
              </Fragment>
            ))}
          </div>
        )}
        {groups.length === 0 && query !== '' && (
          <div className="flex h-full flex-col justify-center text-center font-medium">
            <div className="text-[16px]/[20px] text-dc-text-muted">Can’t seem to find what you’re looking for?</div>
            <a className="text-[14px]/[16px] text-dc-text-link hover:underline" href="https://support.discord.com/hc/en-us/articles/115000070311">Learn more about Quick Switcher</a>
          </div>
        )}
      </div>
      <div className={cn('pt-2.5 text-dc-text-subtle', query !== '' && 'border-t border-dc-border-subtle')}>
        <span className="mr-[3px] text-[12px]/[1.2857142857142858] font-semibold text-dc-text-feedback-positive">Protip:</span>
        <span className="text-[12px]/[16px]">
          Start searches with{' '}
          {Object.entries(MODES).map(([symbol, { label }]) => (
            <span key={symbol}>
              <Tooltip label={label}><span className="rounded-[4px] bg-dc-background-base-lowest px-1 py-0.5 font-dc-mono">{symbol}</span></Tooltip>{' '}
            </span>
          ))}
          to narrow results. <a className="text-dc-text-link hover:underline" href="https://support.discord.com/hc/en-us/articles/115000070311">Learn more</a>
        </span>
      </div>
    </section>
  );
  if (!showTutorial) return panel;
  return (
    <div className="relative w-full max-w-[680px]">
      {panel}
      <div ref={tutorialRef} className="pointer-events-none absolute -inset-x-15 -top-20 font-dc text-white transition-opacity duration-200 ease-in-out starting:opacity-0">
        <div className="relative top-2.5 h-15 overflow-hidden pt-[30px] text-center text-[18px]/[24px] font-medium">
          <div aria-hidden={expanded} className={cn('absolute w-full motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-in-out', expanded && '-translate-y-full opacity-0')}>Search for servers, channels or DMs</div>
          <div aria-hidden={!expanded} className={cn('absolute w-full motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-in-out', !expanded && 'translate-y-full opacity-0')}>Select a result and press ENTER to jump to it</div>
        </div>
        {['left-0', 'right-0 -scale-x-100'].map((side) => (
          <div key={side} className={cn('absolute top-0', side)}>
            <div className={cn('absolute top-[118px] w-max motion-safe:translate-y-[var(--arrow-y)] motion-safe:transition-[translate] motion-safe:duration-200', expanded && 'motion-reduce:opacity-0')}><img src={arrow} alt="" /></div>
            <div className={cn('absolute top-0 w-max origin-top-left rotate-[40deg] motion-safe:transition-[translate,opacity] motion-safe:duration-200', expanded ? 'translate-y-3 opacity-0' : 'translate-x-2.5 translate-y-6')}><img src={firstArrow} alt="" /></div>
            <div className={cn('absolute top-0 w-max origin-top-left translate-x-[85px] rotate-[70deg] motion-safe:transition-[translate,opacity] motion-safe:duration-200', expanded && '-translate-y-2.5 opacity-0')}><img src={secondArrow} alt="" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ResultProps {
  id: string;
  item: QuickSwitcherItem;
  selected: boolean;
  onHover: () => void;
  onClick: () => void;
}

const CHANNEL_NAMES = {
  text: 'Text Channel', rules: 'Text Channel', voice: 'Voice Channel', stage: 'Stage Channel',
  announcements: 'Announcement Channel', forum: 'Forum Channel', media: 'Media Channel', app: 'App Channel', thread: 'Thread',
};

function resultLabel({ name, type, note, detail, mentionCount = 0, private: isPrivate }: QuickSwitcherItem) {
  const unread = mentionCount > 0 ? `, ${mentionCount} unread ${mentionCount === 1 ? 'message' : 'messages'}` : '';
  if (type === 'group') return `${name}, Group Message${unread}`;
  if (type === 'user') return [name, 'User', note].filter(Boolean).join(', ') + unread;
  if (type === 'server') return `${name}, Server`;
  if (type === 'game' || type === 'page') return undefined;
  const kind = type === 'thread' && isPrivate ? 'Private Thread' : CHANNEL_NAMES[type];
  return [name, kind, detail].filter(Boolean).join(', ');
}

function Result({ id, item, selected, onHover, onClick }: ResultProps) {
  const { type, name, note = DEFAULT_NOTES[type], detail, unread, mentionCount = 0 } = item;
  return (
    <div
      id={id}
      role="option"
      aria-label={resultLabel(item)}
      aria-selected={selected}
      tabIndex={-1}
      className={cn(
        'flex h-[34px] cursor-pointer items-baseline overflow-hidden rounded-[3px] px-2.5 text-[16px]/[34px] font-medium text-dc-interactive-text',
        (unread || mentionCount > 0) && 'text-dc-text-strong',
        selected && 'bg-dc-interactive-background-selected',
      )}
      onMouseMove={onHover}
      onClick={onClick}
    >
      <span className="mr-[5px] flex w-5 shrink-0 items-center justify-center self-center text-dc-interactive-text">
        <ResultImage item={item} />
      </span>
      <span className="flex min-w-0 flex-auto items-baseline whitespace-nowrap">
        <span className="mr-1 truncate">{name}</span>
        {mentionCount > 0 && (
          <span className="mr-1 shrink-0 rounded-[3px] bg-dc-background-feedback-notification px-1.5 py-[3px] text-[12px]/[12px] font-medium text-white shadow-[0_1px_0_#0000003d,inset_0_1px_0_#ffffff29] text-shadow-[0_1px_0_#0000003d]">
            {mentionCount}
          </span>
        )}
        {item.voiceUsers && item.voiceUsers.length > 0 && <AvatarPile look="compact" className="shrink-0 self-center" users={item.voiceUsers} max={4} />}
        {note && <span className={type === 'user' ? 'shrink-0 font-normal opacity-60' : 'mt-px truncate text-[10px]/[14px] font-semibold text-dc-text-muted'}>{note}</span>}
      </span>
      {item.platforms && (
        <span className="ml-3 flex min-w-[68px] justify-end gap-1 self-center text-dc-icon-muted">
          {PLATFORM_ORDER.filter((platform) => item.platforms?.includes('roblox') ? platform === 'roblox' : item.platforms?.includes(platform)).map((platform) => (
            <span key={platform} className="grid size-5 place-items-center"><Icon name={PLATFORM_ICONS[platform]} size={16} /><span className="sr-only capitalize">{platform}</span></span>
          ))}
        </span>
      )}
      {detail && <span className="ml-1 max-w-[140px] min-w-0 self-center truncate text-[14px]/[18px] text-dc-interactive-text opacity-60">{detail}</span>}
    </div>
  );
}

function ResultImage({ item: { type, name, image, icon = 'link', status, mobile, private: isPrivate, ageRestricted, spoiler } }: { item: QuickSwitcherItem }) {
  if (type === 'page') return <Icon name={icon} size={16} />;
  if ((type === 'user' || type === 'group') && image) return <Avatar src={image} size={20} status={status} mobile={mobile} />;
  if (type === 'server') return <ServerIcon name={name} src={image} size={20} className="rounded-[3px] leading-[1]" />;
  if (image) return <img className={cn('size-5 object-cover', type === 'game' ? 'rounded-[2px]' : 'rounded-[3px]')} src={image} alt="" />;
  if (type === 'user' || type === 'group' || type === 'game') return <Icon name={type === 'game' ? 'apps' : 'group'} size={16} />;
  return <ChannelIcon type={type} private={isPrivate} ageRestricted={ageRestricted} spoiler={spoiler} size={16} className="text-current" />;
}

export function QuickSwitcherButton({ className, children = 'Find or start a conversation', ...props }: ComponentProps<'button'>) {
  return (
    <div className="flex h-[49px] shrink-0 items-center border-b border-dc-border-subtle px-2">
      <Button variant="secondary" size="sm" fullWidth className={className} {...props}>
        <Tooltip label={children} whenTruncated><span className="block truncate">{children}</span></Tooltip>
      </Button>
    </div>
  );
}
