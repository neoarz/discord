import { createContext, useContext, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type User } from '#components/avatar';
import { Icon, type IconName } from '#components/icon';
import { SearchBar } from '#components/search-bar';
import { SettingsRowBadge } from '#components/settings-row';
import { Tooltip } from '#components/tooltip';

const CATEGORY_GAP = 24;
const ITEM_GAP = 8;

export type SettingsModalSubItem = string | {
  /** The `title` of a SettingsCategory on the page, or its `shortTitle` when it has one. */
  readonly label: string;
  /** A mark at the right: a word such as `Beta`, which becomes a blue badge, or an element. The word `New` is hidden while the category is marked. */
  readonly badge?: ReactNode;
};

export interface SettingsModalItem {
  /** The name of the page. It must be unique, because `selected` and `onSelect` use it. */
  readonly label: string;
  /** The icon before the name. */
  readonly icon: IconName;
  /** Draws the entry in red, as for Log Out. */
  readonly variant?: 'danger';
  /** A mark at the right: a word such as `New`, which becomes a blue badge, or an element such as a NumberBadge or an Icon. The word `New` is hidden while the page is open. */
  readonly badge?: ReactNode;
  /** The categories of the page, listed under the entry while the page is open. */
  readonly subItems?: readonly SettingsModalSubItem[];
}

export interface SettingsModalSection {
  /** The heading above the entries. */
  readonly title: string;
  /** Draws the title. When `false`, only screen readers get it. */
  readonly showTitle?: boolean;
  /** The pages in this section. */
  readonly items: readonly SettingsModalItem[];
}

export interface SettingsModalProps extends Omit<ComponentProps<'div'>, 'onSelect'> {
  /** The person whose picture and name are at the top of the sidebar. */
  user: User;
  /** The groups of pages in the sidebar, with a line between them. */
  sections: readonly SettingsModalSection[];
  /** The `label` of the open page, or `Profiles` for the entry with the picture. You keep it yourself and change it in `onSelect`. */
  selected: string;
  /** The category of the open page that is marked in the sidebar and scrolled into view at first. Without it, or if the page does not have it, the first one is marked. */
  defaultSubItem?: string;
  /** The text in the search bar at first. It finds pages by their name, their categories and the title of their section, also when other letters stand between, as `apprnc` finds Appearance. */
  defaultQuery?: string;
  /** Called with the `label` of the page that was clicked, or `Profiles`. */
  onSelect?: (label: string) => void;
  /** Draws the shade under the search bar as if the list is scrolled. */
  scrolled?: boolean;
  /** The version of Discord in small text at the end of the sidebar. */
  version?: string;
  /** The version of the desktop app, after `version` and a dot, such as `0.0.390 arm64 (74099)`. */
  appVersion?: string;
  /** Called with `copy-version` when someone clicks the version, and with `more` for the link that opens a menu in Discord. */
  onFooterAction?: (action: 'copy-version' | 'more') => void;
  /** The open page, a SettingsPanel. */
  children?: ReactNode;
}

const CategoryNavigation = createContext<{ current?: string; jump: (label: string) => void } | null>(null);

function topOfPanel(scroller: HTMLElement) {
  const preview = scroller.querySelector('[data-settings-panel-sticky-decoration]');
  const top = scroller.getBoundingClientRect().top;
  return Math.max(top, preview?.getBoundingClientRect().bottom ?? top);
}

function visibleCategory(scroller: HTMLElement) {
  const categories = [...scroller.querySelectorAll<HTMLElement>('[data-settings-category]')];
  const { top, bottom } = scroller.getBoundingClientRect();
  const atEnd = scroller.scrollHeight > scroller.clientHeight && scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= 1;
  const category = atEnd ? categories.at(-1) : categories.find((item) => {
    const marker = item.lastElementChild?.getBoundingClientRect().top;
    return marker !== undefined && marker >= top && marker < bottom;
  });
  return category?.dataset.settingsCategory;
}

export function SettingsModal({ user, sections, selected, defaultSubItem, defaultQuery, onSelect, scrolled, version, appVersion, onFooterAction, className, children, ...props }: SettingsModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(defaultSubItem);
  const jumpTarget = useRef<{ top: number; smooth: boolean } | null>(null);
  const previousDefault = useRef(defaultSubItem);
  const history = useRef<{ page: string; panel: string; top: number; category?: string }[]>([]);

  function jump(label: string, animate = true) {
    const scroller = ref.current?.querySelector<HTMLElement>('[data-settings-scroller]');
    const target = scroller && [...scroller.querySelectorAll<HTMLElement>('[data-settings-category]')].find((item) => item.dataset.settingsCategory === label);
    if (!scroller || !target) return;
    const heading = target.firstElementChild ?? target;
    const offset = heading.getBoundingClientRect().top - topOfPanel(scroller) - CATEGORY_GAP;
    const top = Math.max(0, Math.min(scroller.scrollTop + offset, scroller.scrollHeight - scroller.clientHeight));
    setCurrent(label);
    const panel = history.current.at(-1);
    if (panel) panel.category = label;
    const smooth = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    jumpTarget.current = Math.abs(top - scroller.scrollTop) > 0.5 ? { top, smooth } : null;
    scroller.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
  }

  useLayoutEffect(() => {
    const scroller = ref.current?.querySelector<HTMLElement>('[data-settings-scroller]');
    if (!scroller) return;
    const panel = scroller.dataset.settingsScroller ?? '';
    const stack = history.current;
    if (stack.at(-1)?.page !== selected) stack.length = 0;
    const index = stack.findIndex((item) => item.panel === panel);
    const restored = index >= 0 && index < stack.length - 1;
    if (index >= 0) stack.length = index + 1;
    const entry = stack[index] ?? { page: selected, panel, top: 0, category: undefined };
    if (index < 0) stack.push(entry);
    if (restored || index < 0) {
      jumpTarget.current = null;
      scroller.scrollTop = entry.top;
      setCurrent(entry.category);
    }
    if (defaultSubItem && (index < 0 || defaultSubItem !== previousDefault.current)) jump(defaultSubItem, false);
    previousDefault.current = defaultSubItem;

    function onScroll() {
      if (!scroller) return;
      entry.top = scroller.scrollTop;
      const target = jumpTarget.current;
      if (target) {
        if (Math.abs(entry.top - target.top) < 1) {
          jumpTarget.current = null;
          return;
        }
        if (target.smooth) return;
        jumpTarget.current = null;
      }
      const label = visibleCategory(scroller);
      if (label) {
        entry.category = label;
        setCurrent(label);
      }
    }
    function onScrollEnd() {
      if (!jumpTarget.current) return;
      jumpTarget.current = null;
      onScroll();
    }
    scroller.addEventListener('scroll', onScroll);
    scroller.addEventListener('scrollend', onScrollEnd);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      scroller.removeEventListener('scrollend', onScrollEnd);
    };
  }, [selected, defaultSubItem, children]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={selected}
      className={cn('flex h-full max-h-full w-full max-w-[1400px] overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-base-lower font-dc text-dc-text shadow-dc-high [@media(max-width:1080px)]:relative [@media(max-width:1080px)]:overflow-y-auto [@media(max-width:1080px)]:rounded-none [@media(max-width:1080px)]:border-0 [@media(max-width:1080px)]:pt-[33px] [@media(max-width:1080px)]:before:absolute [@media(max-width:1080px)]:before:inset-x-0 [@media(max-width:1080px)]:before:top-8 [@media(max-width:1080px)]:before:border-t [@media(max-width:1080px)]:before:border-dc-border-muted', className)}
      {...props}
    >
      <CategoryNavigation value={{ current, jump }}>
        <SettingsModalSidebar user={user} sections={sections} selected={selected} defaultSubItem={defaultSubItem} defaultQuery={defaultQuery} onSelect={onSelect} scrolled={scrolled} version={version} appVersion={appVersion} onFooterAction={onFooterAction} />
      </CategoryNavigation>
      {children}
    </div>
  );
}

export type SettingsModalSidebarProps = Pick<SettingsModalProps, 'user' | 'selected' | 'defaultSubItem' | 'defaultQuery' | 'onSelect' | 'scrolled' | 'version' | 'appVersion' | 'onFooterAction'> & {
  /** The groups of pages in the sidebar, with a line between them. */
  sections: readonly SettingsModalSection[];
};

function subItemLabel(item: SettingsModalSubItem): string {
  return typeof item === 'string' ? item : item.label;
}

function matches(text: string, query: string): boolean {
  const letters = text.toLowerCase();
  let from = 0;
  for (const letter of query.toLowerCase()) {
    from = letters.indexOf(letter, from) + 1;
    if (from === 0) return false;
  }
  return true;
}

function search(sections: readonly SettingsModalSection[], query: string): SettingsModalSection[] {
  return sections.map((section) => {
    if (matches(section.title, query)) return section;
    const items = section.items.flatMap((item) => {
      if (matches(item.label, query)) return item;
      const subItems = item.subItems?.filter((part) => matches(subItemLabel(part), query)) ?? [];
      return subItems.length > 0 ? { ...item, subItems } : [];
    });
    return { ...section, items };
  }).filter(({ items }) => items.length > 0);
}

export function SettingsModalSidebar({ user, sections, selected, defaultSubItem, defaultQuery = '', onSelect, scrolled, version, appVersion, onFooterAction }: SettingsModalSidebarProps) {
  const navigation = useContext(CategoryNavigation);
  const [query, setQuery] = useState(defaultQuery);
  const [isScrolled, setIsScrolled] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const page = list?.querySelector('[aria-current="page"]')?.parentElement;
    if (!list || !page) return;
    const hidden = page.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom + ITEM_GAP;
    if (hidden > 0) list.scrollTop += hidden;
  }, [selected]);

  const found = search(sections, query);
  return (
    <aside aria-label="Settings sidebar" className="flex flex-[0_0_253px] flex-col border-r border-dc-border-muted bg-dc-background-base-lower pt-4 pl-3">
      <div className="relative pr-4 pl-1">
        <SettingsModalProfile user={user} selected={selected === 'Profiles'} onClick={() => onSelect?.('Profiles')} />
        <SearchBar value={query} onChange={({ currentTarget }) => setQuery(currentTarget.value)} />
        {found.length === 0 && (
          <div className="flex flex-col items-center gap-1 py-6 text-[14px]/[18px]">
            <p className="font-semibold text-dc-text-strong">No search results found</p>
            <p className="text-dc-text-subtle">We tried, but came up empty.</p>
          </div>
        )}
        <div className={cn('pointer-events-none absolute top-full right-4 left-0 z-1 h-10 bg-linear-to-b from-dc-background-base-lower to-transparent opacity-0 transition-opacity duration-200 ease-out', (scrolled || isScrolled) && 'opacity-100')} />
      </div>
      <nav aria-label="Settings pages" className="flex min-h-0 flex-1 flex-col">
        <div ref={listRef} className="dc-scrollbar-thin dc-scrollbar-fade mr-1 flex min-h-0 flex-col gap-6 overflow-y-auto [scrollbar-gutter:stable] pt-3 pr-1 pb-4 pl-1" onScroll={({ currentTarget }) => setIsScrolled(currentTarget.scrollTop > 12)}>
          <ul className="flex flex-col gap-2">
            {found.map(({ title, showTitle = true, items }) => (
              <li key={title} className="flex flex-col gap-1 border-b border-dc-border-subtle pb-2 last:border-b-0">
                <h3 className={showTitle ? 'mx-2 mt-2 mb-1 text-[14px]/[18px] font-medium text-dc-text-muted' : 'sr-only'}>{title}</h3>
                <ul className="flex flex-col gap-1">
                  {items.map((item) => {
                    const categories = item.subItems?.filter((part) => subItemLabel(part).trim());
                    const open = item.label === selected;
                    const expandable = categories && categories.length > 1;
                    return (
                      <SettingsModalSidebarItem key={item.label} {...item} selected={open} expanded={expandable ? open : undefined} onClick={() => {
                        onSelect?.(item.label);
                        if (open && expandable) navigation?.jump(subItemLabel(categories[0]!));
                      }}>
                        {open && expandable && <SettingsModalSubnav items={categories} defaultSelected={defaultSubItem} />}
                      </SettingsModalSidebarItem>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
          <SettingsModalSidebarFooter version={version} appVersion={appVersion} onFooterAction={onFooterAction} />
        </div>
      </nav>
    </aside>
  );
}

const ITEM_CLASS = 'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] p-2 text-left text-[16px]/[20px] dc-focus-ring';
const SELECTED_CLASS = 'bg-dc-background-mod-normal text-dc-text-strong transition-[background-color] duration-300';
const REST_CLASS = 'text-dc-text-muted hover:bg-dc-background-mod-muted hover:text-dc-text-strong data-discord-hovered:bg-dc-background-mod-muted data-discord-hovered:text-dc-text-strong';

export function SettingsModalProfile({ user, selected, onClick }: {
  /** The person whose picture and name are shown. */
  user: User;
  /** Draws the entry as the open page. */
  selected?: boolean;
  /** Called when the entry is clicked. */
  onClick?: () => void;
}) {
  return (
    <div className="pb-2">
      <button type="button" aria-current={selected ? 'page' : undefined} className={cn(ITEM_CLASS, 'max-w-[236px] justify-start', selected ? SELECTED_CLASS : REST_CLASS)} onClick={onClick}>
        <Avatar src={user.avatar} size={48} decoration={user.decoration} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-medium text-dc-text-strong">{user.name}</span>
          <span className="flex items-center gap-1 text-[14px]/[18px]">
            <span className="truncate">Edit Profiles</span>
            <Icon name="pencil" size={12} className="shrink-0" />
          </span>
        </span>
      </button>
    </div>
  );
}

export interface SettingsModalSidebarItemProps extends Omit<SettingsModalItem, 'subItems'> {
  /** Whether the categories of this page are visible. Leave out for pages without a list. */
  expanded?: boolean;
  /** Draws the entry as the open page. */
  selected?: boolean;
  /** Draws it as if the pointer is over it. */
  hovered?: boolean;
  /** Called when the entry is clicked. */
  onClick?: () => void;
  /** A SettingsModalSubnav under the entry, while its page is open. */
  children?: ReactNode;
}

export function SettingsModalSidebarItem({ label, icon, variant, badge, selected, expanded, hovered, onClick, children }: SettingsModalSidebarItemProps) {
  const isDanger = variant === 'danger';
  return (
    <li>
      <button
        type="button"
        aria-current={selected ? 'page' : undefined}
        aria-expanded={expanded}
        data-discord-hovered={hovered || undefined}
        className={cn(ITEM_CLASS, selected ? SELECTED_CLASS : REST_CLASS, isDanger && 'hover:bg-dc-background-feedback-mod-critical data-discord-hovered:bg-dc-background-feedback-mod-critical')}
        onClick={onClick}
      >
        <span className="flex items-center gap-2">
          <Icon name={icon} size={20} className={cn('shrink-0', isDanger && 'text-dc-icon-feedback-critical')} />
          <span className={cn('font-medium', isDanger && 'text-dc-text-feedback-critical')}>{label}</span>
        </span>
        {badge && !(selected && badge === 'New') && <span className="flex shrink-0"><SettingsRowBadge>{badge}</SettingsRowBadge></span>}
      </button>
      {children}
    </li>
  );
}

export function SettingsModalSubnav({ items, defaultSelected }: {
  /** The categories of the page. A click scrolls to the one with the same name. */
  items: readonly SettingsModalSubItem[];
  /** The category that is marked at first. Without it, or if it is not in `items`, the first one is. */
  defaultSelected?: string;
}) {
  const navigation = useContext(CategoryNavigation);
  const [selected, setSelected] = useState(defaultSelected);
  const labels = items.map(subItemLabel);
  const marked = labels.find((label) => label === (navigation ? navigation.current : selected)) ?? labels[0];
  return (
    <ul className="relative ml-[17px] flex flex-col gap-4 py-2 pl-[19px]">
      <li aria-hidden className="absolute inset-y-2 left-0 w-0.5 rounded-[1px] bg-dc-background-mod-subtle" />
      {items.map((item) => {
        const label = subItemLabel(item);
        const isSelected = label === marked;
        const badge = typeof item === 'string' ? undefined : item.badge;
        return (
          <li key={label} className="relative">
            {isSelected && <span aria-hidden className="absolute inset-y-0 -left-[19px] w-0.5 rounded-full bg-dc-interactive-text-active" />}
            <button
              type="button"
              aria-current={isSelected ? 'location' : undefined}
              className={cn('flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] text-left text-[16px]/[20px] dc-focus-ring', isSelected ? 'text-dc-interactive-text-active' : 'text-dc-text-muted hover:text-dc-interactive-text-hover')}
              onClick={() => navigation ? navigation.jump(label) : setSelected(label)}
            >
              {label}
              {badge && !(isSelected && badge === 'New') && <SettingsRowBadge>{badge}</SettingsRowBadge>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function SettingsModalSidebarFooter({ version = 'stable 700817 (9913586)', appVersion, onFooterAction }: Pick<SettingsModalProps, 'version' | 'appVersion' | 'onFooterAction'>) {
  return (
    <div className="pt-0.5 text-[10px]/[16px]">
      <Tooltip label="Click to copy version" delay={500}>
        <button type="button" className="block cursor-pointer rounded-[4px] text-left text-dc-text-muted dc-focus-ring" onClick={() => onFooterAction?.('copy-version')}>
          {version}
          {appVersion && <><FooterDot />{appVersion}</>}
        </button>
      </Tooltip>
      <a className="rounded-[4px] text-dc-text-link dc-focus-ring hover:underline" href="https://discord.com/privacy">Privacy Policy</a>
      <FooterDot />
      <a className="rounded-[4px] text-dc-text-link dc-focus-ring hover:underline" href="https://discord.com/terms">Terms of Service</a>
      <FooterDot />
      <button type="button" className="cursor-pointer rounded-[4px] text-dc-text-muted dc-focus-ring hover:text-dc-text" onClick={() => onFooterAction?.('more')}>More</button>
    </div>
  );
}

function FooterDot() {
  return <span aria-hidden className="mx-1 text-dc-text-muted">•</span>;
}
