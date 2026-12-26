import { sections } from '~/catalog';
import type { PageLink } from '~/page';
import type { SolidIconName } from './icons';

export interface DocsTab {
  readonly title: string;
  readonly icon?: SolidIconName;
  readonly groups: readonly { readonly title: string; readonly pages: readonly PageLink[] }[];
}

const GUIDES: readonly PageLink[] = [
  { path: '/', title: 'Introduction' },
  { path: '/installation', title: 'Installation' },
  { path: '/building-a-message', title: 'Building a Message' },
  { path: '/themes', title: 'Themes' },
  { path: '/screenshots', title: 'Screenshots' },
  { path: '/components', title: 'All Components' },
];

export const TABS: readonly DocsTab[] = [
  { title: 'Home', groups: [{ title: 'Getting Started', pages: GUIDES }] },
  ...sections.map(({ title, groups }, index): DocsTab => ({
    title,
    icon: index === 0 ? 'book' : 'list',
    groups: groups.map((group) => ({ title: group.title, pages: group.entries.map((entry) => ({ path: `/components/${entry.name}`, title: entry.title })) })),
  })),
];

export const tabOf = ({ group }: { readonly group: string }): DocsTab | undefined => TABS.find(({ groups }) => groups.some(({ title }) => title === group));

export const firstPath = (tab: DocsTab) => tab.groups[0]?.pages[0]?.path ?? '/';

const PATHS = new Set(TABS.flatMap(({ groups }) => groups.flatMap(({ pages }) => pages.map(({ path }) => path))));

export const isPage = (path: string): boolean => PATHS.has(path.length > 1 ? path.replace(/\/$/, '') : path);
