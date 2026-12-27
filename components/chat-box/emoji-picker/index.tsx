import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { cn, moveFocus } from '#utils';
import { Button } from '#components/button';
import { Emoji, EmojiImage, EMOJI_SECTIONS } from '#components/emoji';
import { EXPRESSION_PICKER_LOCKED_CLASS, PICKER_PULSE, ExpressionPickerNewBadge, pickerCellId, pickerGridTarget, pickerSectionInView, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator, type ExpressionPickerServer } from '#components/expression-picker';
import { Icon, type IconName } from '#components/icon';
import { SearchBar } from '#components/search-bar';
import { Tooltip } from '#components/tooltip';
import { WishlistButton } from '#components/wishlist-button';

export { EMOJI_PICKER_SECTIONS } from './emoji-picker-sections';

export interface EmojiPickerEmoji {
  /** The emoji: a character, or the URL of a custom one. */
  readonly value: string;
  /** The name without colons, such as `thumbsup`. Different for each emoji of a section. */
  readonly name: string;
  /** More names for the same emoji. The search finds them, and the bar at the bottom lists them. */
  readonly otherNames?: readonly string[];
  /** Draws it in the skin tone chosen beside the search bar. Only for a `value` that is a character. */
  readonly skinTones?: boolean;
  /** Puts a star before the name in the bar at the bottom. It does not add the emoji to a favorites section. */
  readonly favorite?: boolean;
  /** The server it came from in Favorites or Frequently Used. */
  readonly source?: ExpressionPickerServer;
  /** How often and how recently you use it. A score above 100 raises its search rank. */
  readonly usageScore?: number;
  /** Marks one emoji that needs Nitro in a regular section. */
  readonly locked?: boolean;
  /** A label in the bar at the bottom: Popular or Newly Added. */
  readonly tag?: 'popular' | 'new';
}

export interface EmojiPickerSection {
  /** The heading, and the tooltip of its icon at the left. Different for each section. */
  readonly name: string;
  /** The icon of a section that is not a server, such as `clock`. */
  readonly icon?: IconName;
  /** The server the emoji belong to. Its picture takes the place of an icon. */
  readonly server?: ExpressionPickerServer;
  /** A separate row of top emoji before Favorites, with a trophy. Up to three new emoji go together at the end. */
  readonly top?: boolean;
  /** Colors the section and puts a lock on its rail icon. A locked server shows three rows until you open the rest. */
  readonly locked?: boolean;
  /** The emoji of the section, in order. */
  readonly emoji: readonly EmojiPickerEmoji[];
}

export interface EmojiPickerProps {
  /** The groups of emoji, in order. End with `EMOJI_PICKER_SECTIONS` for the emoji Discord has itself. */
  sections: readonly EmojiPickerSection[];
  /** `chat` fills an ExpressionPicker. `reaction` stands alone, 498 by 440 pixels. */
  type?: 'chat' | 'reaction';
  /** The text in the search bar at first. */
  defaultQuery?: string;
  /** The skin tone at first, for emoji with `skinTones`. */
  defaultSkinTone?: EmojiPickerSkinTone;
  /** Starts with the list of skin tones open. */
  defaultSkinTonesOpen?: boolean;
  /** The names of the sections that start closed. */
  defaultCollapsed?: readonly string[];
  /** The name of the emoji in the bar at the bottom, until you point at another one. Without it, the first emoji. */
  defaultInspected?: string;
  /** Classes for the outside, such as another height for `reaction`. */
  className?: string;
  /** Turns on Super Reactions: a purple edge, and the round button beside the search bar is filled. Only for `reaction`. */
  superReaction?: boolean;
  /** Called with the emoji, its value in the chosen skin tone, and whether to finish picking. Shift keeps the picker open. */
  onSelect?: (emoji: EmojiPickerEmoji, value: string, isFinalSelection: boolean) => void;
  /** Called instead of `onSelect` on Alt-click. */
  onToggleFavorite?: (emoji: EmojiPickerEmoji) => void;
  /** Called when the heart beside Get Nitro changes. */
  onWishlistChange?: (selected: boolean) => void;
  /** Called by the round button beside the search bar with the new value for `superReaction`. */
  onSuperReactionChange?: (superReaction: boolean) => void;
  /** Shows Add Emoji in both kinds of picker. Turn it off in a direct message. */
  showAddEmoji?: boolean;
  /** Called by the Add Emoji button. */
  onAddEmoji?: () => void;
  /** Called by the offer of Nitro, which slides in while only locked sections are in view. */
  onNitroClick?: () => void;
}

const LONG_RAIL = 7;
const FIRST_OWN_SECTION = EMOJI_SECTIONS[0]?.name ?? '';

export function EmojiPicker({ sections, type = 'chat', defaultQuery = '', defaultSkinTone, defaultSkinTonesOpen, defaultCollapsed = [], defaultInspected, className, superReaction = false, onSelect, onToggleFavorite, onWishlistChange, onSuperReactionChange, showAddEmoji = true, onAddEmoji, onNitroClick }: EmojiPickerProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
  const [skinTone, setSkinTone] = useState<EmojiPickerSkinTone>(defaultSkinTone ?? 'none');
  const [pointed, setPointed] = useState(() => findEmoji(sections, defaultInspected));
  const [expanded, setExpanded] = useState<readonly string[]>([]);
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const columns = useColumns(listRef);
  const search = toSearchKey(query);
  const keywords = useKeywords(search !== '');
  const searchRef = useRef<HTMLInputElement>(null);
  const [more, setMore] = useState<EmojiPickerSection>();
  const [pulse, setPulse] = useState<EmojiPickerEmoji>();
  const results = useMemo(() => searchEmoji(sections, search, keywords), [sections, search, keywords]);
  const visible = search ? results.filter(({ section, emoji }) => !collapsed.includes(LOCKED_RESULTS) || !(section.locked || emoji.locked)) : results.filter(({ section }) => !collapsed.includes(section.name));
  const inspected = visible.find(({ emoji, section }) => emoji === pointed?.emoji && section === pointed.section) ?? visible[0];
  const activeId = more ? pickerCellId(listId, more.name) : inspected && pickerCellId(listId, inspected.section.name, inspected.emoji.name);
  const source = inspected && (inspected.emoji.source ?? inspected.section.server ?? sections.find((section) => section.server && section.emoji.some((emoji) => emoji.value === inspected.emoji.value))?.server);
  const unlockedCount = results.filter(({ emoji, section }) => !emoji.locked && !section.locked).length;
  const moreLabel = more && (expanded.includes(more.name) ? 'View less emoji' : 'View all server emoji');
  const superLabel = superReaction ? 'Super Reactions enabled' : 'Enable Super Reactions';
  const hasServers = sections.some(({ server }) => server);
  const firstOwnSection = sections.findIndex(({ name }) => name === FIRST_OWN_SECTION);

  function find(text: string) {
    setQuery(text);
    setPointed(undefined);
    setMore(undefined);
    if (listRef.current) listRef.current.scrollTop = 0;
    setSelectedSection(sections[0]?.name);
  }

  function toggle(name: string) {
    setMore(undefined);
    setCollapsed(collapsed.includes(name) ? collapsed.filter((candidate) => candidate !== name) : [...collapsed, name]);
  }

  function open(name: string) {
    // The sections are not in the list during a search.
    flushSync(() => {
      if (query) find('');
      setSelectedSection(name);
    });
    const list = listRef.current;
    const section = list?.children[sections.findIndex((candidate) => candidate.name === name)];
    if (list && section) list.scrollTop += section.getBoundingClientRect().top - list.getBoundingClientRect().top;
  }

  const inspect = useCallback((item: { emoji: EmojiPickerEmoji; section: EmojiPickerSection }) => {
    setPointed(item);
    setMore(undefined);
  }, []);

  const activate = useCallback((emoji: EmojiPickerEmoji, event: { altKey: boolean; shiftKey: boolean }) => {
    if (event.altKey) {
      if (!emoji.favorite) setPulse(emoji);
      onToggleFavorite?.(emoji);
    } else onSelect?.(emoji, toSkinTone(emoji, skinTone), !event.shiftKey);
  }, [skinTone, onSelect, onToggleFavorite]);

  function navigate(event: KeyboardEvent<HTMLElement>) {
    const target = pickerGridTarget(event, listRef.current);
    if (!target) return;
    const section = sections.find((item) => item.name === target.dataset.section);
    if (!section) return;
    const emoji = section.emoji.find((item) => item.name === target.dataset.discordCell);
    if (event.key === 'Enter') {
      if (emoji) activate(emoji, event);
      else target.click();
    } else if (emoji) inspect({ emoji, section });
    else setMore(section);
  }

  function cell(emoji: EmojiPickerEmoji, section: EmojiPickerSection) {
    return <EmojiPickerCell id={pickerCellId(listId, section.name, emoji.name)} key={`${section.name} ${emoji.name}`} emoji={emoji} section={section} skinTone={skinTone} selected={!more && inspected?.emoji === emoji && inspected.section === section} pulse={pulse === emoji} onPulse={setPulse} hideLock={Boolean(search || section.locked)} onInspect={inspect} onSelect={activate} />;
  }

  /** A locked server ends with a button in its last cell, in the third row or after all of its emoji. */
  function cells(section: EmojiPickerSection): ReactNode {
    if (type === 'chat' && section.top && section.server) {
      const recent = section.emoji.filter((emoji) => emoji.tag === 'new').slice(0, Math.min(3, columns));
      const top = section.emoji.filter((emoji) => !recent.includes(emoji)).slice(0, columns - recent.length);
      return (
        <>
          {top.map((emoji) => cell(emoji, section))}
          {recent.length > 0 && (
            <div className="group/new relative mb-5 flex">
              <div className={cn('flex rounded-t-[4px] ring-1 ring-[#2d7d46] group-hover/new:ring-[#2d7d46]/50', recent.length > 1 && (top.length ? 'rounded-bl-[4px]' : 'rounded-br-[4px]'))}>
                {recent.map((emoji) => cell(emoji, section))}
              </div>
              <ExpressionPickerNewBadge alignRight={top.length > 0} />
            </div>
          )}
        </>
      );
    }
    const limit = 3 * columns;
    if (!section.locked || !section.server || section.emoji.length <= limit) return section.emoji.map((emoji) => cell(emoji, section));
    const isExpanded = expanded.includes(section.name);
    return (
      <>
        {(isExpanded ? section.emoji : section.emoji.slice(0, limit - 1)).map((emoji) => cell(emoji, section))}
        <button
          type="button"
          id={pickerCellId(listId, section.name)}
          role="gridcell"
          tabIndex={more === section ? 0 : -1}
          data-discord-cell=""
          data-section={section.name}
          data-discord-inspected={more === section || undefined}
          onMouseMove={() => setMore(section)}
          onFocus={() => setMore(section)}
          aria-label={isExpanded ? 'View less emoji' : 'View all server emoji'}
          className="group/more size-12 cursor-pointer rounded-full p-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset dc-light:text-[#060607]"
          onClick={() => {
            setExpanded(isExpanded ? expanded.filter((name) => name !== section.name) : [...expanded, section.name]);
            if (isExpanded) open(section.name);
          }}
        >
          <MoreIcon isExpanded={isExpanded} />
        </button>
      </>
    );
  }

  return (
    <div
      className={cn(
        'relative grid grid-cols-[48px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] font-dc text-dc-text',
        type === 'chat' ? 'h-full' : 'h-[440px] w-[498px] overflow-hidden rounded-[8px] bg-dc-background-surface-high',
        type === 'reaction' && (superReaction ? 'shadow-[0_0_0_2px_var(--dc-background-brand),0_0_100px_color-mix(in_srgb,var(--dc-background-brand)_50%,transparent)]' : 'shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]'),
        className,
      )}
    >
      <div className={cn('relative z-2 col-span-2 flex items-center gap-3 border-b border-dc-border-subtle px-4 pb-3', type === 'reaction' && 'pt-4')}>
        <SearchBar ref={searchRef} aria-label="Search emoji" role="combobox" aria-haspopup="grid" aria-autocomplete="list" aria-controls={listId} aria-expanded aria-activedescendant={activeId} onKeyDown={navigate} placeholder={moreLabel ?? (pointed ? emojiLabel(pointed.emoji) : type === 'chat' ? 'Find the perfect emoji' : `Find the perfect ${superReaction ? 'Super Reaction' : 'reaction'}`)} value={query} onChange={(event) => find(event.currentTarget.value)} />
        {type === 'reaction' && (
          <Tooltip label={<span className="flex items-center gap-2"><Icon name="nitro-wheel" size={20} />{superLabel}</span>}>
            <button
              type="button"
              aria-label={superLabel}
              aria-pressed={superReaction}
              className="shrink-0 cursor-pointer rounded-[16px] bg-dc-background-base-lowest p-1.5 text-dc-text outline-none transition-[background-color] duration-250 ease-out focus-visible:shadow-[0_0_8px_var(--dc-brand-500)] aria-pressed:bg-dc-brand-500 aria-pressed:text-white"
              onClick={() => onSuperReactionChange?.(!superReaction)}
            >
              <Icon name="super-reaction" size={20} className={cn('transition-[rotate] duration-500 motion-reduce:transition-none', superReaction && 'rotate-360')} />
            </button>
          </Tooltip>
        )}
        <EmojiPickerSkinTones defaultValue={defaultSkinTone} defaultOpen={defaultSkinTonesOpen} onSelect={(tone) => { setSkinTone(tone); searchRef.current?.focus(); }} />
        {showAddEmoji && <Button variant="secondary" size="sm" className="h-10" onClick={onAddEmoji}>Add Emoji</Button>}
      </div>
      <ExpressionPickerRail className="row-span-2" shortcut={firstOwnSection >= LONG_RAIL ? { index: firstOwnSection, label: 'Scroll to Unicode emoji', icon: 'reaction', onClick: () => open(FIRST_OWN_SECTION) } : undefined}>
        {sections.map(({ name, icon, server, locked, top }, index) => (
          <div key={name}>
            {hasServers && !server && sections[index - 1]?.server && !sections[index - 1]?.top && <ExpressionPickerRailSeparator />}
            <ExpressionPickerRailItem label={name} icon={top ? 'trophy' : icon} server={top ? undefined : server} locked={locked} selected={!search && name === selectedSection} className={cn((top || !server) && icon !== 'clock' && 'mb-0.5')} onClick={() => open(name)} />
          </div>
        ))}
      </ExpressionPickerRail>
      <div className="relative min-h-0 overflow-hidden">
        <div id={listId} role="grid" ref={listRef} onKeyDown={navigate} onScroll={({ currentTarget }) => {
          if (!search) setSelectedSection(pickerSectionInView(currentTarget, 0) ?? sections[0]?.name);
        }} className="dc-scrollbar-thin h-full overflow-y-auto pb-2">
          {search && unlockedCount > 0 && <div role="row" className="flex flex-wrap pt-2 pl-2">{results.slice(0, unlockedCount).map(({ emoji, section }) => cell(emoji, section))}</div>}
          {search && results.length > unlockedCount && (
            <>
              {unlockedCount > 0 && <ExpressionPickerLockedDivider />}
              <section aria-label="Available with Nitro" className={EXPRESSION_PICKER_LOCKED_CLASS}>
                <ExpressionPickerHeading className="bg-transparent" icon="nitro-wheel" collapsed={collapsed.includes(LOCKED_RESULTS)} onClick={() => toggle(LOCKED_RESULTS)}>Available with Nitro</ExpressionPickerHeading>
                {!collapsed.includes(LOCKED_RESULTS) && <div role="row" className="flex flex-wrap pl-2">{results.slice(unlockedCount).map(({ emoji, section }) => cell(emoji, section))}</div>}
              </section>
            </>
          )}
          {search && results.length === 0 && <p className="flex h-full items-center justify-center text-center text-[16px]/[20px] text-dc-text-muted">No emoji match your search</p>}
          {!search && sections.map((section, index) => {
            const isCollapsed = collapsed.includes(section.name);
            const isNextLocked = sections[index + 1]?.locked;
            const isBeforeLocked = !section.locked && isNextLocked;
            const isLastLocked = section.locked && !isNextLocked;
            return (
              <section key={section.name} aria-label={section.name} className={cn(!isCollapsed && !isBeforeLocked && !isLastLocked && 'pb-3 last:pb-0', section.locked && EXPRESSION_PICKER_LOCKED_CLASS)}>
                <ExpressionPickerHeading className={cn(section.locked && (section.name === selectedSection ? 'bg-dc-background-base-lower' : 'bg-transparent'))} icon={section.top ? 'trophy' : section.icon} server={section.top ? undefined : section.server} collapsed={isCollapsed} onClick={() => toggle(section.name)}>
                  {section.top && section.server ? `Top Emoji in ${section.server.name}` : section.name}
                </ExpressionPickerHeading>
                {!isCollapsed && <div role="row" className="flex flex-wrap pl-2">{cells(section)}</div>}
                {isBeforeLocked && <ExpressionPickerLockedDivider />}
                {isLastLocked && <hr className="my-4 border-dc-border-normal" />}
              </section>
            );
          })}
        </div>
        <ExpressionPickerNitroBar listRef={listRef} locked={search ? [] : sections.map(({ locked }) => locked)} onClick={onNitroClick} leadingAction={<WishlistButton aria-label="Add Nitro to Wishlist" size="sm" className="bg-dc-control-secondary-background-hover backdrop-blur-none" onChange={onWishlistChange} />}>Unlock every emoji with <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onNitroClick}>Nitro</button></ExpressionPickerNitroBar>
      </div>
      {moreLabel ? (
        <ExpressionPickerInspector title={moreLabel}>
          <MoreIcon isExpanded={expanded.includes(more.name)} small />
        </ExpressionPickerInspector>
      ) : inspected && (
        <ExpressionPickerInspector
          title={emojiLabel(inspected.emoji)}
          source={source?.name}
          server={source}
          favorite={inspected.emoji.favorite}
          tag={inspected.emoji.tag}
        >
          <Emoji value={toSkinTone(inspected.emoji, skinTone)} className="block size-7" />
        </ExpressionPickerInspector>
      )}
    </div>
  );
}

function MoreIcon({ isExpanded, small }: { isExpanded: boolean; small?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={small ? 'size-7' : 'size-10'} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="currentColor" stroke="currentColor" strokeOpacity="0.15" className="fill-transparent group-hover/more:fill-current/10 group-focus-visible/more:fill-current/10" />
      <path fill="currentColor" transform={isExpanded ? 'rotate(180 16 16)' : undefined} d="M10.1953 13.5286C10.4556 13.2682 10.8777 13.2682 11.1381 13.5286L16 18.3905L20.8619 13.5286C21.1223 13.2682 21.5444 13.2682 21.8047 13.5286C22.0651 13.7889 22.0651 14.211 21.8047 14.4714L16.4714 19.8047C16.2111 20.0651 15.7889 20.0651 15.5286 19.8047L10.1953 14.4714C9.93491 14.211 9.93491 13.7889 10.1953 13.5286Z" />
    </svg>
  );
}

/** The key of the locked results in the list of closed sections. No section can have it as a name. */
const LOCKED_RESULTS = '\0locked';

/** The words are many, so they load with the first search, as in Discord. */
function useKeywords(searching: boolean): ReadonlyMap<string, string> | undefined {
  const [keywords, setKeywords] = useState<ReadonlyMap<string, string>>();
  useEffect(() => {
    if (searching && !keywords) import('./emoji-picker-keywords').then((module) => setKeywords(module.EMOJI_PICKER_KEYWORDS));
  }, [searching, keywords]);
  return keywords;
}

function useColumns(listRef: RefObject<HTMLDivElement | null>): number {
  const [columns, setColumns] = useState(9);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => setColumns(Math.max(1, Math.floor((list.clientWidth - 8) / 48))));
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef]);
  return columns;
}

function findEmoji(sections: readonly EmojiPickerSection[], name?: string) {
  for (const section of sections) {
    const emoji = section.emoji.find((candidate) => candidate.name === name);
    if (emoji) return { emoji, section };
  }
  return undefined;
}

function toSearchKey(text: string): string {
  return text.toLowerCase().replace(/^:/, '').replace(/:$/, '').replaceAll(/[ _]/g, '');
}

function emojiLabel(emoji: EmojiPickerEmoji) {
  return allNames(emoji).map((name) => `:${name}:`).join(' ');
}

function searchEmoji(sections: readonly EmojiPickerSection[], search: string, keywords?: ReadonlyMap<string, string>) {
  const seen = new Set<string>();
  const matches = [];
  for (const section of sections) {
    for (const emoji of section.emoji) {
      if (!search) {
        matches.push({ emoji, section, score: 0 });
        continue;
      }
      const key = emoji.value.replaceAll('\ufe0f', '');
      if (seen.has(key)) continue;
      const byName = allNames(emoji).some((name) => toSearchKey(name).includes(search));
      if (!byName && (section.server || !keywords?.get(emoji.name)?.includes(search))) continue;
      seen.add(key);
      const name = emoji.name.toLowerCase();
      const whole = name.split('_').some((part) => part === search || part === search + 's');
      const score = 1 + 4 * Number(name === search) + 2 * Number(whole) + Number(name.startsWith(search));
      matches.push({ emoji, section, score: score * Math.max(1, (emoji.usageScore ?? 0) / 100) });
    }
  }
  if (!search) return matches;
  return matches.sort((a, b) => Number(Boolean(a.section.locked || a.emoji.locked)) - Number(Boolean(b.section.locked || b.emoji.locked)) || b.score - a.score || a.emoji.name.localeCompare(b.emoji.name));
}

function allNames({ name, otherNames = [] }: EmojiPickerEmoji): readonly string[] {
  return [name, ...otherNames];
}

/** The tone comes after the first character, also in emoji that are several characters joined together. */
function toSkinTone({ value, skinTones }: EmojiPickerEmoji, tone: EmojiPickerSkinTone): string {
  const modifier = SKIN_TONES.find(({ name }) => name === tone)?.modifier;
  if (!skinTones || !modifier) return value;
  const [first = '', ...rest] = value.split('\u200d');
  return [first.replaceAll('\ufe0f', '') + modifier, ...rest].join('\u200d');
}

interface EmojiPickerCellProps {
  id: string;
  emoji: EmojiPickerEmoji;
  section: EmojiPickerSection;
  skinTone: EmojiPickerSkinTone;
  selected: boolean;
  onInspect: (inspected: { emoji: EmojiPickerEmoji; section: EmojiPickerSection }) => void;
  onSelect: (emoji: EmojiPickerEmoji, event: { altKey: boolean; shiftKey: boolean }) => void;
  pulse: boolean;
  onPulse: (emoji: EmojiPickerEmoji | undefined) => void;
  hideLock: boolean;
}

/** Discord has almost 2,000 emoji, so pointing at one must not draw the others again. */
const EmojiPickerCell = memo(function EmojiPickerCell({ id, emoji, section, skinTone, selected, pulse, onPulse, hideLock, onInspect, onSelect }: EmojiPickerCellProps) {
  const inspect = () => onInspect({ emoji, section });
  return (
    <button
      type="button"
      id={id}
      role="gridcell"
      tabIndex={selected ? 0 : -1}
      data-discord-cell={emoji.name}
      data-section={section.name}
      data-discord-inspected={selected || undefined}
      aria-label={`:${emoji.name}:`}
      onAnimationEnd={() => pulse && onPulse(undefined)}
      className={cn('relative size-12 cursor-pointer rounded-[4px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset', pulse && PICKER_PULSE, selected && 'bg-dc-interactive-background-selected dc-light:bg-dc-background-base-low dc-light:inset-ring dc-light:inset-ring-dc-border-subtle')}
      onMouseMove={inspect}
      onFocus={inspect}
      onClick={(event) => { event.stopPropagation(); onSelect(emoji, event); }}
    >
      <EmojiImage lazy value={toSkinTone(emoji, skinTone)} className="block size-10" />
      {!hideLock && emoji.locked && <span className="absolute inset-1 flex items-center justify-center rounded-[2px] bg-black/60 text-dc-icon-strong dc-light:bg-dc-primary-200/60"><Icon name="lock" size={16} /></span>}
    </button>
  );
});

const SKIN_TONES = [
  { name: 'none', modifier: '', label: 'None' },
  { name: 'light', modifier: '\u{1f3fb}', label: 'Light skin tone' },
  { name: 'medium-light', modifier: '\u{1f3fc}', label: 'Medium-light skin tone' },
  { name: 'medium', modifier: '\u{1f3fd}', label: 'Medium skin tone' },
  { name: 'medium-dark', modifier: '\u{1f3fe}', label: 'Medium dark skin tone' },
  { name: 'dark', modifier: '\u{1f3ff}', label: 'Dark skin tone' },
] as const;

export type EmojiPickerSkinTone = (typeof SKIN_TONES)[number]['name'];

export interface EmojiPickerSkinTonesProps {
  /** The skin tone of the hand at first. */
  defaultValue?: EmojiPickerSkinTone;
  /** Starts with the list open. */
  defaultOpen?: boolean;
  /** Called with the name of the skin tone you click. */
  onSelect?: (tone: EmojiPickerSkinTone) => void;
}

const HAND = '👏';

export function EmojiPickerSkinTones({ defaultValue = 'none', defaultOpen = false, onSelect }: EmojiPickerSkinTonesProps) {
  const [value, setValue] = useState<EmojiPickerSkinTone>(defaultValue);
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const element = container.current;
    if (!isOpen || !element) return;
    const outside = (event: MouseEvent) => {
      if (event.target instanceof Node && !element.contains(event.target)) setIsOpen(false);
    };
    element.ownerDocument.addEventListener('mousedown', outside);
    return () => element.ownerDocument.removeEventListener('mousedown', outside);
  }, [isOpen]);

  const selected = SKIN_TONES.find(({ name }) => name === value) ?? SKIN_TONES[0];
  return (
    <div ref={container} className="relative shrink-0" onKeyDown={(event) => {
      if (!isOpen) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        setIsOpen(false);
        trigger.current?.focus();
      } else if (event.key === 'Tab') setIsOpen(false);
      else moveFocus(event, '[role="option"]');
    }}>
      <button ref={trigger} tabIndex={isOpen ? -1 : 0} type="button" aria-label={`Select emoji skin tone, ${selected.label}`} aria-haspopup="listbox" aria-expanded={isOpen} className="dc-focus-ring block cursor-pointer rounded-[4px] p-[7px]" onClick={() => {
        flushSync(() => setIsOpen(true));
        container.current?.querySelector<HTMLElement>('[role="option"]')?.focus({ preventScroll: true });
      }}>
        <Emoji value={HAND + selected.modifier} className="block size-6" />
      </button>
      {isOpen && (
        <div role="listbox" aria-label="Skin tones" className="absolute -top-px -right-px flex flex-col overflow-hidden rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-higher motion-safe:animate-[dc-picker-tones_125ms_linear]">
          {[selected, ...SKIN_TONES.filter((tone) => tone !== selected)].map((tone, index) => (
            <button
              key={tone.name}
              type="button"
              role="option"
              aria-label={tone.label}
              aria-selected={tone === selected}
              className={cn('dc-focus-ring shrink-0 cursor-pointer p-[7px] transition-colors duration-100 hover:bg-dc-interactive-background-hover', index > 0 && 'motion-safe:animate-[dc-picker-tone_125ms_ease-out_backwards]')}
              style={{ animationDelay: `${index * 20}ms` }}
              onClick={() => {
                setValue(tone.name);
                onSelect?.(tone.name);
                setIsOpen(false);
              }}
            >
              <Emoji value={HAND + tone.modifier} className="block size-6" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
