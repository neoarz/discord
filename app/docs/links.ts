import { sections } from '~/catalog';
import { GUIDES, groupOf, PAGES, type Page } from '~/content';
import type { SolidIconName } from './icons';

export interface DocsTab {
  readonly title: string;
  readonly icon?: SolidIconName;
  readonly groups: readonly { readonly title: string; readonly pages: readonly Page[] }[];
}

const pagesOf = (group: string) => PAGES.filter((page) => page.group === group);

export const TABS: readonly DocsTab[] = [
  { title: 'Home', groups: [{ title: 'Getting Started', pages: GUIDES }] },
  ...sections.map(({ title, groups }, index): DocsTab => ({
    title,
    icon: index === 0 ? 'book' : 'list',
    groups: groups.map((group) => ({ title: group.title, pages: pagesOf(group.title) })),
  })),
];

export function tabOf(page: Page): DocsTab | undefined {
  const group = groupOf(page.path);
  return TABS.find(({ groups }) => groups.some(({ title }) => title === (group?.title ?? page.group)));
}

export const firstPath = (tab: DocsTab) => tab.groups[0]?.pages[0]?.path ?? '/';
