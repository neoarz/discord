import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router';
import type { Page } from '~/page';
import { cn } from '#utils';
import { CLYDE, DiscordIcon, LineIcon, SolidIcon } from './icons';
import { firstPath, TABS, tabOf } from './links';

const LINK = 'whitespace-nowrap font-medium text-docs-400 hover:text-docs-300';
/** Thickens the text a little without making it wider. */
export const THICK = '[text-shadow:-0.2px_0_0_currentColor,0.2px_0_0_currentColor]';

export interface NavbarProps {
  page: Page;
  onSearch: () => void;
  sidebarOpen: boolean;
  onOpenSidebar: () => void;
}

const subscribe = () => () => {};
const shortcut = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform) ? '⌘K' : 'Ctrl K';

export function Navbar({ page, onSearch, sidebarOpen, onOpenSidebar }: NavbarProps) {
  const searchShortcut = useSyncExternalStore(subscribe, shortcut, () => 'Ctrl K');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const current = tabOf(page);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = ({ target }: PointerEvent) => !(target instanceof Node && menuRef.current?.contains(target)) && setIsMenuOpen(false);
    const onKeyDown = ({ key }: KeyboardEvent) => key === 'Escape' && setIsMenuOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-30 w-full bg-docs-background text-docs-400">
      <div className="absolute inset-0 -z-10 border-b border-transparent bg-white/[0.03]" />
      <div className="mx-4 flex h-16 items-center gap-x-4 lg:mx-12 lg:grid lg:grid-cols-3">
        <div className="flex flex-1 items-center">
          <Link prefetch="intent" to="/" aria-label="Discord home page" className="flex h-7 items-center gap-1.5 select-none text-[#fbfbfb]">
            <DiscordIcon paths={CLYDE} className="size-7" />
            <span className="font-docs-logo text-[16.5px] leading-none font-extrabold tracking-[-0.01em] uppercase">Discord</span>
          </Link>
        </div>
        <button type="button" onClick={onSearch} className="group/search hidden h-9 flex-1 cursor-pointer items-center justify-between gap-2 rounded-lg pr-3 pl-3.5 text-sm leading-6 ring-1 lg:flex bg-docs-background text-white/50 brightness-110 ring-docs-600/30 hover:brightness-125 hover:ring-docs-800">
          <span className="flex items-center gap-2"><LineIcon name="search" className="size-4 text-docs-400 group-hover/search:text-docs-200" />Search...</span>
          <span className="text-xs font-semibold">{searchShortcut}</span>
        </button>
        <nav aria-label="Site" className="hidden flex-1 items-center justify-end gap-6 text-sm lg:flex">
          <Link prefetch="intent" to="/installation" className={LINK}>Installation</Link>
          <Link prefetch="intent" to="/components" className="flex items-center gap-1 font-medium text-docs-primary-light">All Components<LineIcon name="chevron-right" strokeWidth={2} className="size-3 opacity-90" /></Link>
        </nav>
        <div ref={menuRef} className="relative flex items-center gap-3 lg:hidden">
          <button type="button" aria-label="Search" onClick={onSearch} className="flex size-8 items-center justify-center"><SolidIcon name="magnifying-glass" className="size-4" /></button>
          <button type="button" aria-label="More" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex h-7 w-5 items-center justify-center"><SolidIcon name="ellipsis-vertical" className="size-4" /></button>
          {isMenuOpen && (
            <div className="absolute top-10 right-0 grid w-44 gap-3 rounded-2xl border p-4 text-sm border-white/[0.07] bg-docs-background">
              {TABS.map((tab) => <Link prefetch="intent" key={tab.title} to={firstPath(tab)} onClick={() => setIsMenuOpen(false)} className={LINK}>{tab.title}</Link>)}
            </div>
          )}
        </div>
      </div>
      <nav aria-label="Sections" className="hidden h-12 gap-x-6 px-12 text-sm lg:flex">
        {TABS.map((tab) => {
          const isCurrent = tab === current;
          return (
            <Link prefetch="intent" key={tab.title} to={firstPath(tab)} aria-current={isCurrent ? 'true' : undefined} className={cn('group relative flex h-full items-center gap-2 font-medium', isCurrent ? cn('text-docs-200', THICK) : 'text-docs-400 hover:text-docs-300')}>
              {tab.icon && <SolidIcon name={tab.icon} className="size-4" />}
              {tab.title}
              <span className={cn('absolute bottom-0 left-0 h-[1.5px] w-full', isCurrent ? 'bg-docs-primary-light' : 'group-hover:bg-docs-700')} />
            </Link>
          );
        })}
      </nav>
      <button type="button" aria-label={`Pages, ${page.group}, ${page.title}`} aria-expanded={sidebarOpen} aria-controls="docs-pages" onClick={onOpenSidebar} className="flex h-14 w-full items-center px-5 text-left text-sm leading-6 lg:hidden">
        <LineIcon name="menu" strokeWidth={2} className="size-4" />
        <span className="ml-4 flex shrink-0 items-center gap-3">{page.group}<LineIcon name="chevron-right" strokeWidth={2} className="size-3 text-docs-400" /></span>
        <span className="ml-3 min-w-0 flex-1 truncate font-semibold text-docs-200">{page.title}</span>
      </button>
    </header>
  );
}
