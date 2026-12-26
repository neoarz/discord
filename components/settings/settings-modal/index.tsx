import { useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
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
  /** A mark at the right: a word such as `Beta`, which becomes a blue badge, or an element. */
  readonly badge?: ReactNode;
};

export interface SettingsModalItem {
  /** The name of the page. It must be unique, because `selected` and `onSelect` use it. */
  readonly label: string;
  /** The icon before the name. */
  readonly icon: IconName;
  /** Draws the entry in red, as for Log Out. */
  readonly variant?: 'danger';
  /** A mark at the right: a word such as `New`, which becomes a blue badge, or an element such as a NumberBadge or an Icon. */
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
  /** The text in the search bar at first. Only pages with this text in their name or categories are listed. */
  defaultQuery?: string;
  /** Called with the `label` of the page that was clicked, or `Profiles`. */
  onSelect?: (label: string) => void;
  /** Draws the shade under the search bar as if the list is scrolled. */
  scrolled?: boolean;
  /** The version of Discord in small text at the end of the sidebar. */
  version?: string;
  /** The version of the desktop app, in a second line under `version`, such as `0.0.390 arm64 (74099)`. */
  appVersion?: string;
  /** Called with `copy-version` when someone clicks the version, and with `more` for the link that opens a menu in Discord. */
  onFooterAction?: (action: 'copy-version' | 'more') => void;
  /** The open page, a SettingsPanel. */
  children?: ReactNode;
}

/** Scrolls only the page, never the document around the modal. The attributes come from SettingsCategory and SettingsPanel. */
function showCategory(modal: HTMLElement, title: string, behavior: ScrollBehavior): void {
  const scroller = modal.querySelector('[data-settings-scroller]');
  const category = [...modal.querySelectorAll('[data-settings-category]')].find((element) => element.getAttribute('data-settings-category') === title);
  if (!scroller || !category) return;
  scroller.scrollBy({ top: category.getBoundingClientRect().top - scroller.getBoundingClientRect().top - CATEGORY_GAP, behavior });
}

export function SettingsModal({ user, sections, selected, defaultSubItem, defaultQuery, onSelect, scrolled, version, appVersion, onFooterAction, className, children, ...props }: SettingsModalProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (ref.current && defaultSubItem) showCategory(ref.current, defaultSubItem, 'instant');
  }, [selected, defaultSubItem]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={selected}
      className={cn('flex h-full max-h-full w-full max-w-[1400px] overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-base-lower font-dc text-dc-text shadow-dc-high [@media(max-width:1080px)]:relative [@media(max-width:1080px)]:overflow-y-auto [@media(max-width:1080px)]:rounded-none [@media(max-width:1080px)]:border-0 [@media(max-width:1080px)]:pt-[33px] [@media(max-width:1080px)]:before:absolute [@media(max-width:1080px)]:before:inset-x-0 [@media(max-width:1080px)]:before:top-8 [@media(max-width:1080px)]:before:border-t [@media(max-width:1080px)]:before:border-dc-border-muted', className)}
      {...props}
    >
      <SettingsModalSidebar user={user} sections={sections} selected={selected} defaultSubItem={defaultSubItem} defaultQuery={defaultQuery} onSelect={onSelect} scrolled={scrolled} version={version} appVersion={appVersion} onFooterAction={onFooterAction} />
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

function matches(item: SettingsModalItem, query: string): boolean {
  return [item.label, ...(item.subItems ?? []).map(subItemLabel)].some((text) => text.toLowerCase().includes(query.trim().toLowerCase()));
}

export function SettingsModalSidebar({ user, sections, selected, defaultSubItem, defaultQuery = '', onSelect, scrolled, version, appVersion, onFooterAction }: SettingsModalSidebarProps) {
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

  const found = sections.map((section) => ({ ...section, items: section.items.filter((item) => matches(item, query)) })).filter(({ items }) => items.length > 0);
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
                  {items.map((item) => (
                    <SettingsModalSidebarItem key={item.label} {...item} selected={item.label === selected} onClick={() => onSelect?.(item.label)}>
                      {item.label === selected && item.subItems && <SettingsModalSubnav items={item.subItems} defaultSelected={defaultSubItem} />}
                    </SettingsModalSidebarItem>
                  ))}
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
  /** Draws the entry as the open page. */
  selected?: boolean;
  /** Draws it as if the pointer is over it. */
  hovered?: boolean;
  /** Called when the entry is clicked. */
  onClick?: () => void;
  /** A SettingsModalSubnav under the entry, while its page is open. */
  children?: ReactNode;
}

export function SettingsModalSidebarItem({ label, icon, variant, badge, selected, hovered, onClick, children }: SettingsModalSidebarItemProps) {
  const isDanger = variant === 'danger';
  return (
    <li>
      <button
        type="button"
        aria-current={selected ? 'page' : undefined}
        data-discord-hovered={hovered || undefined}
        className={cn(ITEM_CLASS, selected ? SELECTED_CLASS : REST_CLASS, isDanger && 'hover:bg-dc-background-feedback-mod-critical data-discord-hovered:bg-dc-background-feedback-mod-critical')}
        onClick={onClick}
      >
        <span className="flex items-center gap-2">
          <Icon name={icon} size={20} className={cn('shrink-0', isDanger && 'text-dc-icon-feedback-critical')} />
          <span className={cn('font-medium', isDanger && 'text-dc-text-feedback-critical')}>{label}</span>
        </span>
        {badge && <span className="flex shrink-0"><SettingsRowBadge>{badge}</SettingsRowBadge></span>}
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
  const [selected, setSelected] = useState(defaultSelected);
  const labels = items.map(subItemLabel);
  const marked = labels.find((label) => label === selected) ?? labels[0];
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
              onClick={(event) => {
                setSelected(label);
                const modal = event.currentTarget.closest<HTMLElement>('[role="dialog"]');
                if (modal) showCategory(modal, label, 'smooth');
              }}
            >
              {label}
              {badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function SettingsModalSidebarFooter({ version = 'stable 700817 (9913586)', appVersion, onFooterAction }: Pick<SettingsModalProps, 'version' | 'appVersion' | 'onFooterAction'>) {
  return (
    <div className="pt-1 text-[10px]/[16px]">
      <Tooltip label="Click to copy version" delay={500}>
        <button type="button" className="block cursor-pointer rounded-[4px] text-left text-dc-text-muted dc-focus-ring" onClick={() => onFooterAction?.('copy-version')}>
          <span className="block">{version}</span>
          {appVersion && <span className="block">{appVersion}</span>}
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
