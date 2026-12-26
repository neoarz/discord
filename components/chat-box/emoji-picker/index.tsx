import { memo, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Emoji, EMOJI_SECTIONS } from '#components/emoji';
import { EXPRESSION_PICKER_LOCKED_CLASS, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator, type ExpressionPickerServer } from '#components/expression-picker';
import { Icon, type IconName } from '#components/icon';
import { SearchBar } from '#components/search-bar';
import { Tooltip } from '#components/tooltip';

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
  /** Covers the emoji with a lock, because it needs Nitro. Clicking it still calls `onSelect`. */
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
  /** Colors the section and puts a lock on it, because it needs Nitro. Set `locked` on its emoji too. A server then shows three rows, until you open the rest. */
  readonly locked?: boolean;
  /** The emoji of the section, in order. */
  readonly emoji: readonly EmojiPickerEmoji[];
}

export interface EmojiPickerProps {
  /** The groups of emoji, in order. End with `EMOJI_PICKER_SECTIONS` for the emoji Discord has itself. */
  sections: readonly EmojiPickerSection[];
  /** `chat` fills an ExpressionPicker and has an Add Emoji button. `reaction` stands alone, 498 by 440 pixels, without that button. */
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
  /** Called with the emoji you click as it is in `sections`, and with its value in the chosen skin tone. */
  onSelect?: (emoji: EmojiPickerEmoji, value: string) => void;
  /** Called by the round button beside the search bar with the new value for `superReaction`. */
  onSuperReactionChange?: (superReaction: boolean) => void;
  /** Called by the Add Emoji button. Only `chat` has it. */
  onAddEmoji?: () => void;
  /** Called by the offer of Nitro, which slides in while only locked sections are in view. */
  onNitroClick?: () => void;
}

const LONG_RAIL = 7;
const FIRST_OWN_SECTION = EMOJI_SECTIONS[0]?.name ?? '';

export function EmojiPicker({ sections, type = 'chat', defaultQuery = '', defaultSkinTone, defaultSkinTonesOpen, defaultCollapsed = [], defaultInspected, className, superReaction = false, onSelect, onSuperReactionChange, onAddEmoji, onNitroClick }: EmojiPickerProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
  const [skinTone, setSkinTone] = useState<EmojiPickerSkinTone>(defaultSkinTone ?? 'none');
  const [pointed, setPointed] = useState(() => findEmoji(sections, defaultInspected));
  const [expanded, setExpanded] = useState<readonly string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const columns = useColumns(listRef);
  const search = toSearchKey(query);
  const keywords = useKeywords(search !== '');
  const everything = sections.flatMap((section) => section.emoji.map((emoji) => ({ emoji, section, byName: allNames(emoji).some((name) => toSearchKey(name).includes(search)) })));
  // An emoji whose name fits comes before one that only has a fitting keyword.
  const found = [...everything.filter(({ byName }) => byName), ...everything.filter(({ emoji, section, byName }) => !byName && !section.server && keywords?.get(emoji.name)?.includes(search))];
  const results = [...found.filter(({ emoji }) => !emoji.locked), ...found.filter(({ emoji }) => emoji.locked)];
  const inspected = results.find(({ emoji, section }) => emoji === pointed?.emoji && section === pointed.section) ?? results[0];
  const unlockedCount = found.filter(({ emoji }) => !emoji.locked).length;
  const hasServers = sections.some(({ server }) => server);
  const firstOwnSection = sections.findIndex(({ name }) => name === FIRST_OWN_SECTION);

  function find(text: string) {
    setQuery(text);
    setPointed(undefined);
  }

  function toggle(name: string) {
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

  function cell(emoji: EmojiPickerEmoji, section: EmojiPickerSection) {
    return <EmojiPickerCell key={`${section.name} ${emoji.name}`} emoji={emoji} section={section} skinTone={skinTone} selected={inspected?.emoji === emoji && inspected.section === section} onInspect={setPointed} onSelect={onSelect} />;
  }

  /** A locked server ends with a button in its last cell, in the third row or after all of its emoji. */
  function cells(section: EmojiPickerSection): ReactNode {
    const limit = 3 * columns;
    if (!section.locked || !section.server || section.emoji.length <= limit) return section.emoji.map((emoji) => cell(emoji, section));
    const isExpanded = expanded.includes(section.name);
    return (
      <>
        {(isExpanded ? section.emoji : section.emoji.slice(0, limit - 1)).map((emoji) => cell(emoji, section))}
        <button
          type="button"
          aria-label={isExpanded ? 'View less emoji' : 'View all server emoji'}
          className="group/more size-12 cursor-pointer rounded-full p-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset dc-light:text-[#060607]"
          onClick={() => setExpanded(isExpanded ? expanded.filter((name) => name !== section.name) : [...expanded, section.name])}
        >
          <svg viewBox="0 0 32 32" className="size-10" aria-hidden>
            <rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="currentColor" stroke="currentColor" strokeOpacity="0.15" className="fill-transparent group-hover/more:fill-current/10 group-focus-visible/more:fill-current/10" />
            <path fill="currentColor" transform={isExpanded ? 'rotate(180 16 16)' : undefined} d="M10.1953 13.5286C10.4556 13.2682 10.8777 13.2682 11.1381 13.5286L16 18.3905L20.8619 13.5286C21.1223 13.2682 21.5444 13.2682 21.8047 13.5286C22.0651 13.7889 22.0651 14.211 21.8047 14.4714L16.4714 19.8047C16.2111 20.0651 15.7889 20.0651 15.5286 19.8047L10.1953 14.4714C9.93491 14.211 9.93491 13.7889 10.1953 13.5286Z" />
          </svg>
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
        <SearchBar aria-label="Search emoji" placeholder={type === 'chat' ? 'Find the perfect emoji' : `Find the perfect ${superReaction ? 'Super Reaction' : 'reaction'}`} value={query} onChange={(event) => find(event.currentTarget.value)} />
        {type === 'reaction' && (
          <Tooltip label={<span className="flex items-center gap-2"><Icon name="nitro-wheel" size={20} />{superReaction ? 'Super Reactions enabled' : 'Enable Super Reactions'}</span>}>
            <button
              type="button"
              aria-label="Super Reactions"
              aria-pressed={superReaction}
              className="shrink-0 cursor-pointer rounded-[16px] bg-dc-background-base-lowest p-1.5 text-dc-text outline-none transition-[background-color] duration-250 ease-out focus-visible:shadow-[0_0_8px_var(--dc-brand-500)] aria-pressed:bg-dc-brand-500 aria-pressed:text-white"
              onClick={() => onSuperReactionChange?.(!superReaction)}
            >
              <Icon name="super-reaction" size={20} className={cn('transition-[rotate] duration-500 motion-reduce:transition-none', superReaction && 'rotate-360')} />
            </button>
          </Tooltip>
        )}
        <EmojiPickerSkinTones defaultValue={defaultSkinTone} defaultOpen={defaultSkinTonesOpen} onSelect={setSkinTone} />
        {type === 'chat' && <Button variant="secondary" size="sm" className="h-10" onClick={onAddEmoji}>Add Emoji</Button>}
      </div>
      <ExpressionPickerRail className="row-span-2">
        {sections.map(({ name, icon, server, locked }, index) => (
          <div key={name}>
            {hasServers && !server && sections[index - 1]?.server && <ExpressionPickerRailSeparator />}
            <ExpressionPickerRailItem label={name} icon={icon} server={server} locked={locked} selected={!search && name === selectedSection} className={cn(!server && index > 0 && 'mb-0.5')} onClick={() => open(name)} />
          </div>
        ))}
        {firstOwnSection >= LONG_RAIL && (
          <button type="button" aria-label="Scroll to Unicode emoji" className="dc-focus-ring sticky bottom-0 -mx-2 flex h-12 w-12 cursor-pointer items-center justify-center border-t border-dc-border-normal bg-dc-background-base-lower text-dc-interactive-text hover:text-dc-interactive-text-hover" onClick={() => open(FIRST_OWN_SECTION)}>
            <Icon name="reaction" size={24} />
          </button>
        )}
      </ExpressionPickerRail>
      <div className="relative min-h-0 overflow-hidden">
        <div ref={listRef} className="dc-scrollbar-thin h-full overflow-y-auto pb-2">
          {search && unlockedCount > 0 && <div className="flex flex-wrap pt-2 pl-2">{results.slice(0, unlockedCount).map(({ emoji, section }) => cell(emoji, section))}</div>}
          {search && results.length > unlockedCount && (
            <>
              {unlockedCount > 0 && <ExpressionPickerLockedDivider />}
              <section aria-label="Available with Nitro" className={EXPRESSION_PICKER_LOCKED_CLASS}>
                <ExpressionPickerHeading className="bg-transparent" icon="nitro-wheel" collapsed={collapsed.includes(LOCKED_RESULTS)} onClick={() => toggle(LOCKED_RESULTS)}>Available with Nitro</ExpressionPickerHeading>
                {!collapsed.includes(LOCKED_RESULTS) && <div className="flex flex-wrap pl-2">{results.slice(unlockedCount).map(({ emoji, section }) => cell(emoji, section))}</div>}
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
                <ExpressionPickerHeading className={cn(section.locked && (section.name === selectedSection ? 'bg-dc-background-base-lower' : 'bg-transparent'))} icon={section.icon} server={section.server} collapsed={isCollapsed} onClick={() => toggle(section.name)}>
                  {section.name}
                </ExpressionPickerHeading>
                {!isCollapsed && <div className="flex flex-wrap pl-2">{cells(section)}</div>}
                {isBeforeLocked && <ExpressionPickerLockedDivider />}
                {isLastLocked && <hr className="my-4 border-dc-border-normal" />}
              </section>
            );
          })}
        </div>
        <ExpressionPickerNitroBar listRef={listRef} locked={search ? [] : sections.map(({ locked }) => locked)} onClick={onNitroClick}>Unlock every emoji with <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onNitroClick}>Nitro</button></ExpressionPickerNitroBar>
      </div>
      {inspected && (
        <ExpressionPickerInspector
          title={allNames(inspected.emoji).map((name) => `:${name}:`).join(' ')}
          source={inspected.section.server?.name}
          server={inspected.section.server}
          favorite={inspected.emoji.favorite}
          tag={inspected.emoji.tag}
        >
          <Emoji value={toSkinTone(inspected.emoji, skinTone)} className="block size-7" />
        </ExpressionPickerInspector>
      )}
    </div>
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
  return text.toLowerCase().replaceAll(/[ _]/g, '');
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
  emoji: EmojiPickerEmoji;
  section: EmojiPickerSection;
  skinTone: EmojiPickerSkinTone;
  selected: boolean;
  onInspect: (inspected: { emoji: EmojiPickerEmoji; section: EmojiPickerSection }) => void;
  onSelect?: (emoji: EmojiPickerEmoji, value: string) => void;
}

/** Discord has almost 2,000 emoji, so pointing at one must not draw the others again. */
const EmojiPickerCell = memo(function EmojiPickerCell({ emoji, section, skinTone, selected, onInspect, onSelect }: EmojiPickerCellProps) {
  const inspect = () => onInspect({ emoji, section });
  return (
    <button
      type="button"
      aria-label={`:${emoji.name}:`}
      className={cn('relative size-12 cursor-pointer rounded-[4px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset', selected && 'bg-dc-interactive-background-selected dc-light:bg-dc-background-base-low dc-light:inset-ring dc-light:inset-ring-dc-border-subtle')}
      onMouseMove={inspect}
      onFocus={inspect}
      onClick={() => onSelect?.(emoji, toSkinTone(emoji, skinTone))}
    >
      <Emoji lazy value={toSkinTone(emoji, skinTone)} className="block size-10" />
      {emoji.locked && <span className="absolute inset-1 flex items-center justify-center rounded-[2px] bg-black/60 text-dc-icon-strong dc-light:bg-dc-primary-200/60"><Icon name="lock" size={16} /></span>}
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
  const selected = SKIN_TONES.find(({ name }) => name === value) ?? SKIN_TONES[0];
  return (
    <div className="relative shrink-0" onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}>
      <button type="button" aria-label={`Select emoji skin tone, ${selected.label}`} aria-haspopup="listbox" aria-expanded={isOpen} className="dc-focus-ring block cursor-pointer rounded-[4px] p-[7px]" onClick={() => setIsOpen(true)}>
        <Emoji value={HAND + selected.modifier} className="block size-6" />
      </button>
      {isOpen && (
        <div role="listbox" aria-label="Skin tones" className="absolute -top-px -right-px flex flex-col overflow-hidden rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-higher">
          {[selected, ...SKIN_TONES.filter((tone) => tone !== selected)].map((tone) => (
            <button
              key={tone.name}
              type="button"
              role="option"
              aria-label={tone.label}
              aria-selected={tone === selected}
              className="dc-focus-ring cursor-pointer p-[7px] transition-colors duration-100 hover:bg-dc-interactive-background-hover"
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
