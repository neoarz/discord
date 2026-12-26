import { useSyncExternalStore } from 'react';

export const DOCS_THEMES = ['light', 'ash', 'dark', 'onyx'] as const;
export type DocsTheme = (typeof DOCS_THEMES)[number];

const KEY = 'docs-theme';
const CHANGED = 'docs-theme-change';

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

const readTheme = (): DocsTheme => DOCS_THEMES.find((theme) => theme === localStorage.getItem(KEY)) ?? 'ash';

function setTheme(next: DocsTheme) {
  localStorage.setItem(KEY, next);
  window.dispatchEvent(new Event(CHANGED));
}

/** The pages are built in Ash, so that is what you see before the choice is read. */
export function useDocsTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'ash' as const);

  return { theme, setTheme } as const;
}
