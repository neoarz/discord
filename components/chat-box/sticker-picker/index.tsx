import { useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '#utils';
import { EXPRESSION_PICKER_LOCKED_CLASS, ExpressionPickerHeading, ExpressionPickerInspector, ExpressionPickerLockedDivider, ExpressionPickerNitroBar, ExpressionPickerRail, ExpressionPickerRailItem, ExpressionPickerRailSeparator, type ExpressionPickerServer } from '#components/expression-picker';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { SearchBar } from '#components/search-bar';
import { TextButton } from '#components/text-button';
import omgImage from '#assets/stickers/cheerful-choco/omg.png';
import nodImage from '#assets/stickers/hammy-ham/nod.png';
import stayingCoolImage from '#assets/stickers/sassy-peach/staying-cool.png';
import susImage from '#assets/stickers/smug-shiba/sus.png';

export { STICKER_PICKER_PACKS } from './sticker-picker-packs';

export interface StickerPickerSticker {
  /** The name in the bar at the bottom. The search looks for it. Different for each sticker of a section. */
  readonly name: string;
  /** The URL of the picture. */
  readonly src: string;
}

export interface StickerPickerSection {
  /** The heading, and the tooltip of its icon at the left. Different for each section. */
  readonly name: string;
  /** The icon of a section that is not a server or pack, such as `clock`. */
  readonly icon?: IconName;
  /** The server the stickers belong to. Its picture takes the place of an icon. */
  readonly server?: ExpressionPickerServer;
  /** The URL of the sticker that stands for a pack, when there is no `icon` or `server`. Without it, the first sticker. */
  readonly image?: string;
  /** Darkens the stickers and puts a lock on them, because they need Nitro. Clicking one still calls `onSelect`. */
  readonly locked?: boolean;
  /** The stickers of the section, in order. */
  readonly stickers: readonly StickerPickerSticker[];
  /** You may add stickers to this server. It ends with an Add Sticker button, or with one line that asks for stickers while it has none. */
  readonly canAdd?: boolean;
  /** Offers Server Boosts in that line, for a server without any. */
  readonly needsBoosts?: boolean;
}

export interface StickerPickerProps {
  /** The groups of stickers, in order. End with `STICKER_PICKER_PACKS` for the packs Discord has itself. Without any sticker, the picker offers Nitro. */
  sections: readonly StickerPickerSection[];
  /** The text in the search bar at first. */
  defaultQuery?: string;
  /** The names of the sections that start closed. */
  defaultCollapsed?: readonly string[];
  /** The name of the sticker in the bar at the bottom, until you point at another one. Without it, the first sticker. */
  defaultInspected?: string;
  /** Called with the sticker you click. */
  onSelect?: (sticker: StickerPickerSticker) => void;
  /** Called by the Add Sticker and Manage Stickers buttons of a section with `canAdd`. */
  onAddSticker?: () => void;
  /** Called by the Purchase Boosts button of a section with `needsBoosts`. */
  onBoost?: () => void;
  /** Called by the offers of Nitro: the bar that slides in while only locked sections are in view, and the Subscribe button. */
  onNitroClick?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

const SUGGESTIONS = ['laugh', 'wave', 'yes', 'dance', 'sad', 'no', 'hi', 'bye', 'cry', 'ok'] as const;
const CELL_CLASS = 'relative size-[98px] cursor-pointer rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-dc-interactive-text-hover focus-visible:ring-inset';

/** Fills an ExpressionPicker. */
export function StickerPicker({ sections, defaultQuery = '', defaultCollapsed = [], defaultInspected, onSelect, onAddSticker, onBoost, onNitroClick, className }: StickerPickerProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [selectedSection, setSelectedSection] = useState(sections[0]?.name);
  const [pointed, setPointed] = useState(() => findSticker(sections, defaultInspected));
  const listRef = useRef<HTMLDivElement>(null);
  const search = query.trim().toLowerCase();
  const found = sections.flatMap((section) => section.stickers.filter(({ name }) => name.toLowerCase().includes(search)).map((sticker) => ({ sticker, section })));
  const results = [...found.filter(({ section }) => !section.locked), ...found.filter(({ section }) => section.locked)];
  const unlockedCount = found.filter(({ section }) => !section.locked).length;
  const inspected = results.find(({ sticker, section }) => sticker === pointed?.sticker && section === pointed.section) ?? results[0];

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

  function cell(sticker: StickerPickerSticker, section: StickerPickerSection) {
    const isInspected = inspected?.sticker === sticker && inspected.section === section;
    const inspect = () => setPointed({ sticker, section });
    return (
      <button key={`${section.name} ${sticker.name}`} type="button" aria-label={sticker.name} className={cn(CELL_CLASS, 'isolate p-px')} onMouseMove={inspect} onFocus={inspect} onClick={() => onSelect?.(sticker)}>
        {isInspected && <span className="absolute inset-0 -z-1 bg-dc-interactive-background-selected mask-(image:--dc-image-sticker-mask) mask-size-[100%_100%]" />}
        <img loading="lazy" className={cn('size-24 object-contain', section.locked && 'brightness-40 dc-light:opacity-40 dc-light:brightness-100')} src={sticker.src} alt="" />
        {section.locked && <span className="absolute inset-0 flex items-center justify-center text-dc-icon-strong"><Icon name="lock" size={16} /></span>}
      </button>
    );
  }

  const searchBar = (
    <div className="col-span-2 border-b border-dc-border-subtle px-4 pb-3">
      <SearchBar placeholder="Find the perfect sticker" value={query} onChange={(event) => find(event.currentTarget.value)} />
    </div>
  );

  if (sections.every(({ stickers }) => stickers.length === 0)) {
    return (
      <div className={cn('grid h-full grid-rows-[auto_minmax(0,1fr)] font-dc text-dc-text', className)}>
        {searchBar}
        <StickerPickerOffer onClick={onNitroClick} />
      </div>
    );
  }

  return (
    <div className={cn('grid h-full grid-cols-[48px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] font-dc text-dc-text', className)}>
      {searchBar}
      <ExpressionPickerRail className="row-span-2">
        {sections.map((section, index) => (
          <div key={section.name}>
            {!section.server && sections[index - 1]?.server && <ExpressionPickerRailSeparator />}
            <ExpressionPickerRailItem label={section.name} icon={section.icon} server={section.server} locked={section.locked} image={packImage(section)} selected={!search && section.name === selectedSection} onClick={() => open(section.name)} />
          </div>
        ))}
      </ExpressionPickerRail>
      <div className="relative min-h-0 overflow-hidden">
        <div ref={listRef} className="dc-scrollbar-thin h-full overflow-y-auto pl-2">
          {search && unlockedCount > 0 && <StickerPickerGrid className="pt-2">{results.slice(0, unlockedCount).map(({ sticker, section }) => cell(sticker, section))}</StickerPickerGrid>}
          {search && results.length > unlockedCount && (
            <>
              {unlockedCount > 0 && <ExpressionPickerLockedDivider className="-ml-2" />}
              <section aria-label="Available with Nitro" className={cn('-ml-2 pl-2', EXPRESSION_PICKER_LOCKED_CLASS)}>
                <ExpressionPickerHeading className="-ml-2 bg-transparent" icon="nitro-wheel" collapsed={collapsed.includes(LOCKED_RESULTS)} onClick={() => toggle(LOCKED_RESULTS)}>Available with Nitro</ExpressionPickerHeading>
                {!collapsed.includes(LOCKED_RESULTS) && <StickerPickerGrid>{results.slice(unlockedCount).map(({ sticker, section }) => cell(sticker, section))}</StickerPickerGrid>}
              </section>
            </>
          )}
          {search && results.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center text-[14px]/[18px] font-medium text-dc-primary-400 dc-light:text-[#99aab5]">
              Try searching for another term or select one below
              <div className="max-w-[250px] pt-4">
                {SUGGESTIONS.map((word) => <button key={word} type="button" className="dc-focus-ring mx-1 mb-2 cursor-pointer rounded-[8px] bg-dc-background-surface-high px-2 py-1 text-[14px]/[18px] font-normal text-dc-text" onClick={() => find(word)}>{word}</button>)}
              </div>
            </div>
          )}
          {!search && sections.map((section, index) => {
            const isCollapsed = collapsed.includes(section.name);
            const isNextLocked = sections[index + 1]?.locked;
            return (
              <section key={section.name} aria-label={section.name} className={cn(section.locked && ['-ml-2 flow-root pl-2', EXPRESSION_PICKER_LOCKED_CLASS], section.locked && !isNextLocked && 'mb-4')}>
                <ExpressionPickerHeading className={cn('-ml-2', section.locked && ['mb-4', section.name !== selectedSection && 'bg-transparent'])} icon={section.icon} server={section.server} image={packImage(section)} collapsed={isCollapsed} onClick={() => toggle(section.name)}>
                  {section.name}
                </ExpressionPickerHeading>
                {!isCollapsed && isEmpty(section) && (
                  <div className="mr-1 ml-1 flex h-[54px] items-center overflow-hidden rounded-[4px] bg-dc-background-base-lowest py-2 pr-3 pl-2 text-dc-interactive-text">
                    <Icon name={section.needsBoosts ? 'boost-tier2-simple' : 'sticker'} size={section.needsBoosts ? 24 : 20} className="mr-2 w-6 shrink-0" />
                    <span className="flex-1 text-[14px]/[18px]">{section.needsBoosts ? 'Upload 15+ custom stickers with Server Boosting.' : 'Your server is waiting for you to upload some stickers!'}</span>
                    <TextButton onClick={section.needsBoosts ? onBoost : onAddSticker}>{section.needsBoosts ? 'Purchase Boosts' : 'Manage Stickers'}</TextButton>
                  </div>
                )}
                {!isCollapsed && !isEmpty(section) && (
                  <StickerPickerGrid>
                    {section.stickers.map((sticker) => cell(sticker, section))}
                    {section.canAdd && (
                      <button type="button" className={cn(CELL_CLASS, 'flex flex-col items-center justify-evenly rounded-[8px] bg-dc-background-base-low hover:bg-dc-background-mod-normal')} onClick={onAddSticker}>
                        <span className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--dc-guild-boosting-blue),var(--dc-guild-boosting-purple))] text-white"><Icon name="plus-small" size={18} /></span>
                        <span className="text-[12px]/[16px] text-dc-interactive-text-active">Add Sticker</span>
                      </button>
                    )}
                  </StickerPickerGrid>
                )}
                {!section.locked && isNextLocked && <ExpressionPickerLockedDivider className="-ml-2" />}
                {section.locked && !isNextLocked && <hr className="mt-4 -ml-2 border-dc-border-normal" />}
              </section>
            );
          })}
        </div>
        <ExpressionPickerNitroBar listRef={listRef} locked={search ? [] : sections.map(({ locked }) => locked)} onClick={onNitroClick}>Unlock every sticker with <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onNitroClick}>Nitro</button></ExpressionPickerNitroBar>
      </div>
      {inspected && (
        <ExpressionPickerInspector
          title={inspected.sticker.name}
          source={inspected.section.server?.name ?? inspected.section.name}
          server={inspected.section.server}
          image={packImage(inspected.section)}
        >
          <img className="size-7 object-contain" src={inspected.sticker.src} alt="" />
        </ExpressionPickerInspector>
      )}
    </div>
  );
}

/** The key of the locked results in the list of closed sections. No section can have it as a name. */
const LOCKED_RESULTS = '\0locked';

function isEmpty({ canAdd, needsBoosts, stickers }: StickerPickerSection): boolean {
  return stickers.length === 0 && Boolean(canAdd || needsBoosts);
}

const OFFERED_STICKERS = [omgImage, nodImage, susImage, stayingCoolImage];

function StickerPickerOffer({ onClick }: { onClick?: () => void }) {
  return (
    <div className="col-span-2 mx-5 flex flex-col items-center justify-center text-center">
      <h2 className="mt-4 mb-2 text-[24px]/[32px] font-semibold text-dc-text-strong">Choose from 300 stickers with Nitro</h2>
      <p className="mb-3 text-[16px]/[20px]">Subscribe to add personality to your conversations.</p>
      <div className="mb-5 flex gap-1">{OFFERED_STICKERS.map((image) => <img key={image} className="size-20 object-contain" src={image} alt="" />)}</div>
      <Button variant="expressive" icon="nitro-wheel" onClick={onClick}>Subscribe</Button>
    </div>
  );
}

function StickerPickerGrid({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('grid grid-cols-[repeat(auto-fill,98px)] justify-between gap-y-3 pr-2 pb-3', className)}>{children}</div>;
}

function packImage({ icon, server, image, stickers }: StickerPickerSection): string | undefined {
  return icon || server ? undefined : (image ?? stickers[0]?.src);
}

function findSticker(sections: readonly StickerPickerSection[], name?: string) {
  for (const section of sections) {
    const sticker = section.stickers.find((candidate) => candidate.name === name);
    if (sticker) return { sticker, section };
  }
  return undefined;
}
