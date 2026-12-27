import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link } from 'react-router';
import type { Page } from '~/page';
import { cn } from '#utils';
import { SolidIcon, type SolidIconName } from './icons';
import { firstPath, TABS, tabOf } from './links';
import { THICK } from './navbar';
import { DOCS_THEMES, type DocsTheme } from './theme';

const SWATCHES: Readonly<Record<DocsTheme, string>> = { light: 'bg-white', ash: 'bg-[#4a4b54]', dark: 'bg-[#26262b]', onyx: 'bg-black' };

const BORDER = 'border-white/[0.07]';

export interface SidebarProps {
  page: Page;
  theme: DocsTheme;
  collapsed: boolean;
  open: boolean;
  onThemeChange: (theme: DocsTheme) => void;
  onCollapse: () => void;
  onClose: () => void;
}

export function Sidebar({ page, theme, collapsed, open, onThemeChange, onCollapse, onClose }: SidebarProps) {
  const anchors: readonly { title: string; icon: SolidIconName; path: string }[] = [
    { title: 'Installation', icon: 'gear', path: '/installation' },
    { title: 'All Components', icon: 'code', path: '/components' },
  ];
  const listRef = useRef<HTMLDivElement>(null);
  const tab = tabOf(page);

  function changeTheme(event: ReactKeyboardEvent<HTMLDivElement>) {
    const index = DOCS_THEMES.indexOf(theme);
    let next: DocsTheme | undefined;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown': next = DOCS_THEMES[(index + 1) % DOCS_THEMES.length]; break;
      case 'ArrowLeft':
      case 'ArrowUp': next = DOCS_THEMES.at(index - 1); break;
      case 'Home': next = DOCS_THEMES[0]; break;
      case 'End': next = DOCS_THEMES.at(-1); break;
      default: return;
    }
    if (!next) return;
    event.preventDefault();
    onThemeChange(next);
    event.currentTarget.querySelectorAll('button')[DOCS_THEMES.indexOf(next)]?.focus();
  }

  // `scrollIntoView` would move the page along with the list.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector('[aria-current=page]');
    if (!list || !link || list.clientHeight === 0) return;
    const top = link.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (top < 0 || top > list.clientHeight - 64) list.scrollTop += top - list.clientHeight / 2;
  }, [page, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = ({ key }: KeyboardEvent) => key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <>
      {open && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <nav id="docs-pages" aria-label="Pages" className={cn('flex shrink-0 flex-col border-r max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:w-[19rem] lg:sticky lg:top-28 lg:h-[calc(100vh-7rem)] max-lg:bg-docs-background', BORDER, collapsed ? 'lg:w-16' : 'lg:w-[19rem]', !open && 'max-lg:hidden')}>
        <div className={cn('flex min-h-0 flex-1 flex-col', collapsed && 'lg:hidden')}>
          <div ref={listRef} className="docs-scroll-fade min-h-0 flex-1 overflow-y-auto px-7 py-6 text-sm">
            <ul className="mb-6 flex flex-col gap-3 border-b border-white/[0.07] pb-6 pl-4 lg:hidden">
              {TABS.map((one) => <li key={one.title}><Link prefetch="intent" to={firstPath(one)} onClick={onClose} aria-current={one === tab ? 'true' : undefined} className={cn('font-medium', one === tab ? 'text-docs-primary-light' : 'text-docs-400')}>{one.title}</Link></li>)}
            </ul>
            {tab !== TABS[0] && <ul>
              {anchors.map(({ title, icon, path }) => (
                <li key={title}>
                  <Link prefetch="intent" to={path} onClick={onClose} className="group mb-3 flex items-center gap-3.5 pl-4 leading-6 text-docs-400 hover:text-docs-300">
                    <SolidIcon name={icon} className="size-4 bg-docs-500 group-hover:bg-docs-300" />
                    {title}
                  </Link>
                </li>
              ))}
            </ul>}
            {tab?.groups.map((group) => (
              <section key={group.title} className="mt-6 lg:mt-8">
                <h3 className="mb-3.5 pl-4 font-semibold lg:mb-2.5 text-docs-200">{group.title}</h3>
                <ul className="space-y-px">
                  {group.pages.map(({ path, title }) => {
                    const isCurrent = path === page.path;
                    return (
                      <li key={path}>
                        <Link prefetch="intent" to={path} onClick={onClose} aria-current={isCurrent ? 'page' : undefined} className={cn('block py-1.5 pr-3 pl-4', isCurrent ? cn('text-docs-primary-light', THICK) : 'text-docs-400 hover:text-white')}>{title}</Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <div className={cn('flex items-center justify-end border-t px-7 py-4', BORDER)}>
            <div role="radiogroup" onKeyDown={changeTheme} aria-label="Theme of the examples" className={cn('flex h-[2.375rem] w-[8.5rem] items-center justify-between rounded-full border p-1 lg:h-7 lg:w-[6.25rem] hover:border-white/10', BORDER)}>
              {DOCS_THEMES.map((name) => (
                <button key={name} type="button" role="radio" tabIndex={name === theme ? 0 : -1} aria-checked={name === theme} aria-label={`Show the examples in ${name}`} title={name.charAt(0).toUpperCase() + name.slice(1)} onClick={() => onThemeChange(name)} className="group/theme flex size-[1.875rem] cursor-pointer items-center justify-center rounded-full lg:size-5">
                  <span className={cn('size-4 rounded-full border lg:size-3.5', SWATCHES[name], name === theme ? 'border-transparent ring-2 ring-docs-primary-light' : 'border-docs-500 group-hover/theme:border-docs-300')} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <button type="button" aria-label={collapsed ? 'Open sidebar' : 'Collapse sidebar'} onClick={onCollapse} className="absolute top-5 right-5 cursor-pointer rounded-md p-1.5 max-lg:hidden hover:bg-white/5">
          <SolidIcon name={collapsed ? 'arrow-right-to-line' : 'arrow-left-from-line'} className="size-3.5 bg-docs-300" />
        </button>
      </nav>
    </>
  );
}
