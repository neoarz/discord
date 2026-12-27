import { useEffect, useState } from 'react';
import { data, useLocation, type ShouldRevalidateFunctionArgs } from 'react-router';
import { readPage } from '~/content.server';
import { Article } from '~/docs/article';
import { isPage } from '~/docs/links';
import { Navbar } from '~/docs/navbar';
import { loadSearch, Search } from '~/docs/search';
import { Sidebar } from '~/docs/sidebar';
import { useDocsTheme } from '~/docs/theme';
import { examplesOfPath, loadExamples } from '~/examples';
import { NOT_FOUND, type Page } from '~/page';
import type { Route } from './+types/docs';

/** Runs while the site is built. The page then holds only its own text. */
export async function loader({ request }: Route.LoaderArgs) {
  const { pathname } = new URL(request.url);
  // The site can be in a folder, such as `/discord/` on GitHub Pages.
  const path = `/${`${pathname}/`.slice(import.meta.env.BASE_URL.length)}`.replace(/\/$/, '') || '/';
  const page = await readPage(path.replace(/\.data$/, '').replace(/^\/_root$/, '/'));
  if (!page) throw data(null, 404);
  return page;
}

/** On a slow connection the text is shown first. */
const MOST_WAIT_MS = 500;

/** Opens the page once its examples are there too, so that nothing appears late. */
export async function clientLoader({ request, serverLoader }: Route.ClientLoaderArgs) {
  const wait = new Promise((resolve) => setTimeout(resolve, MOST_WAIT_MS));
  const early = loadExamples(examplesOfPath(new URL(request.url).pathname));
  const page = await serverLoader();
  const names = [...page.intro, ...page.sections.flatMap(({ blocks }) => blocks)].flatMap((block) => (block.type === 'example' ? [block.name] : []));
  await Promise.race([Promise.all([early, loadExamples(names)]), wait]);
  return page;
}

/** All pages are one route, which would keep the text of the first one. */
export const shouldRevalidate = ({ currentUrl, nextUrl }: ShouldRevalidateFunctionArgs) => currentUrl.pathname !== nextUrl.pathname;

export default function DocsPage({ loaderData }: Route.ComponentProps) {
  return <Docs page={loaderData} />;
}

/** A host answers an unknown address in its own way, so the address itself tells if there is a page. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { pathname } = useLocation();
  if (!isPage(pathname)) return <Docs page={NOT_FOUND} />;
  throw error;
}

function Docs({ page }: { page: Page }) {
  const { pathname, hash } = useLocation();
  const { theme, setTheme } = useDocsTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setIsSearchOpen((isOpen) => !isOpen);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const load = () => void loadSearch().catch(() => {});
    window.addEventListener('pointermove', load, { once: true });
    return () => window.removeEventListener('pointermove', load);
  }, []);

  useEffect(() => {
    const load = ({ target }: Event) => {
      const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href^="/"]') : null;
      if (link) void loadExamples(examplesOfPath(link.pathname));
    };
    const events = ['pointerover', 'pointerdown', 'focusin'];
    for (const event of events) document.addEventListener(event, load, { passive: true });
    return () => events.forEach((event) => document.removeEventListener(event, load));
  }, []);

  // The examples load after the page and push the heading down, so go there again.
  useEffect(() => {
    if (!hash) return;
    const scroll = () => document.getElementById(hash.slice(1))?.scrollIntoView();
    scroll();
    const timer = setTimeout(scroll, 400);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <div data-docs="" className="relative min-h-dvh font-docs text-base antialiased">
      <title>{`${page.title} - Discord`}</title>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[64rem] bg-[radial-gradient(49.63%_57.02%_at_58.99%_-7.2%,rgba(121,141,249,0.1)_39.4%,transparent_100%)]" />
      <Navbar page={page} sidebarOpen={isSidebarOpen} onSearch={() => setIsSearchOpen(true)} onOpenSidebar={() => setIsSidebarOpen(true)} />
      <div className="relative flex items-start">
        <Sidebar page={page} theme={theme} collapsed={isCollapsed} open={isSidebarOpen} onThemeChange={setTheme} onCollapse={() => setIsCollapsed(!isCollapsed)} onClose={() => setIsSidebarOpen(false)} />
        <Article key={page.path} page={page} theme={theme} />
      </div>
      {isSearchOpen && <Search onClose={() => setIsSearchOpen(false)} />}
    </div>
  );
}
