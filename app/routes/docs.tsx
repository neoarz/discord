import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { findPage, NOT_FOUND } from '~/content';
import { Article } from '~/docs/article';
import { Navbar } from '~/docs/navbar';
import { Search } from '~/docs/search';
import { Sidebar } from '~/docs/sidebar';
import { useDocsTheme } from '~/docs/theme';

export default function Docs() {
  const { pathname, hash } = useLocation();
  const { theme, setTheme } = useDocsTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const page = findPage(pathname) ?? NOT_FOUND;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setIsSearchOpen((isOpen) => !isOpen);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
      <title>{`${page.title} - Discord UI`}</title>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[64rem] bg-[radial-gradient(49.63%_57.02%_at_58.99%_-7.2%,rgba(121,141,249,0.1)_39.4%,transparent_100%)]" />
      <Navbar page={page} onSearch={() => setIsSearchOpen(true)} onOpenSidebar={() => setIsSidebarOpen(true)} />
      <div className="relative flex items-start">
        <Sidebar page={page} theme={theme} collapsed={isCollapsed} open={isSidebarOpen} onThemeChange={setTheme} onCollapse={() => setIsCollapsed(!isCollapsed)} onClose={() => setIsSidebarOpen(false)} />
        <Article page={page} theme={theme} />
      </div>
      {isSearchOpen && <Search onClose={() => setIsSearchOpen(false)} />}
    </div>
  );
}
