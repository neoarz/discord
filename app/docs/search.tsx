import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import type { SearchEntry } from '~/search-entry';
import { cn } from '#utils';
import { LineIcon } from './icons';

let entries: Promise<readonly SearchEntry[]> | undefined;

export function loadSearch(): Promise<readonly SearchEntry[]> {
  entries ??= fetch(`${import.meta.env.BASE_URL}search.json`).then((response): Promise<readonly SearchEntry[]> => {
    if (!response.ok) throw new Error(`The search did not load: ${response.status}`);
    return response.json();
  });
  // A failed load is tried again the next time.
  entries.catch(() => (entries = undefined));
  return entries;
}

const MOST_RESULTS = 20;

function findEntries(entries: readonly SearchEntry[], query: string): readonly SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const phrase = words.join(' ');
  const rank = ({ title, type, keywords }: SearchEntry) => {
    const name = title.toLowerCase();
    if (type === 'page' && name === phrase) return -2;
    if (type === 'page' && keywords.includes(phrase)) return -1;
    return (name.startsWith(phrase) ? 0 : name.includes(words[0] ?? '') ? 1 : 2) + (type === 'page' ? 0 : 3);
  };
  const isCommon = ({ title, isCommon: isEverywhere }: SearchEntry) => isEverywhere && words.every((word) => title.toLowerCase().includes(word));
  return entries
    .filter((entry) => !isCommon(entry) && words.every((word) => [entry.title, ...entry.trail, ...entry.keywords].join(' ').toLowerCase().includes(word)))
    .toSorted((a, b) => rank(a) - rank(b))
    .slice(0, MOST_RESULTS);
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const start = text.toLowerCase().indexOf(query.toLowerCase().trim());
  if (start < 0) return text;
  const end = start + query.trim().length;
  return <>{text.slice(0, start)}<mark className="bg-transparent text-docs-primary-light">{text.slice(start, end)}</mark>{text.slice(end)}</>;
}

export function Search({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const layerRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const [entries, setEntries] = useState<readonly SearchEntry[]>();
  const results = findEntries(entries ?? [], query);

  useEffect(() => void loadSearch().then(setEntries, console.error), []);

  useEffect(() => { listRef.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }, [selected]);

  // The browser keeps the focus inside, and gives it back to the button that opened this.
  useLayoutEffect(() => {
    const layer = layerRef.current;
    layer?.showModal();
    layer?.querySelector('input')?.focus();
    return () => layer?.close();
  }, []);

  function open(entry: SearchEntry | undefined) {
    if (!entry) return;
    onClose();
    void navigate(entry.path);
  }

  /** Enter can come before the list has loaded. Then it opens the first result, unless the search was closed. */
  async function openSelected() {
    if (entries) return open(results[selected]);
    const [first] = findEntries(await loadSearch(), query);
    if (layerRef.current) open(first);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') openSelected().catch(console.error);
    if ((event.key !== 'ArrowDown' && event.key !== 'ArrowUp') || results.length === 0) return;
    event.preventDefault();
    setSelected((selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
  }

  return (
    <dialog ref={layerRef} aria-label="Search" className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-4 text-inherit outline-none backdrop:bg-transparent sm:p-6 md:p-12" onKeyDown={onKeyDown} onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <button type="button" aria-label="Close search" tabIndex={-1} className="absolute inset-0 bg-black/40 transition-opacity duration-250 starting:opacity-0" onClick={onClose} />
      <div className="relative mx-auto mt-1.5 flex max-w-[640px] flex-col overflow-hidden rounded-[1.25rem] shadow-[0_57px_34px_0_rgba(0,0,0,0.01),0_25px_25px_0_rgba(0,0,0,0.02),0_6px_14px_0_rgba(0,0,0,0.02)] ring-1 transition duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:scale-[0.96] starting:opacity-0 bg-docs-background ring-white/[0.06]">
        <div className={cn('h-14 px-1.5 pt-1.5', results.length === 0 && 'h-15.5 pb-1.5')}>
          <div className="relative h-full rounded-2xl border border-white/10">
            <LineIcon name="search" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-docs-400" />
            <input
              role="combobox"
              aria-label="Search"
              aria-expanded={results.length > 0}
              aria-controls={results.length > 0 ? 'docs-search-results' : undefined}
              aria-activedescendant={results[selected] ? `docs-result-${selected}` : undefined}
              value={query}
              placeholder="Search..."
              className="size-full bg-transparent pl-[36.3px] text-base leading-6 font-medium tracking-[-0.2px] outline-none text-white placeholder:text-docs-600"
              onChange={(event) => {
                setQuery(event.currentTarget.value);
                setSelected(0);
              }}
            />
          </div>
        </div>
        {results.length > 0 && (
          <>
            <ul ref={listRef} id="docs-search-results" role="listbox" aria-label="Results" className="max-h-[min(20rem,calc(100vh-12rem))] overflow-y-auto px-1.5 pt-1.5 [scrollbar-width:none]">
              {results.map((entry, index) => (
                <li key={entry.path} id={`docs-result-${index}`} role="option" aria-selected={index === selected} className={cn('flex cursor-pointer items-start gap-2 rounded-[0.875rem] px-2 py-1.5 last:mb-2', index === selected && 'bg-white/5')} onMouseMove={() => setSelected(index)} onClick={() => open(entry)}>
                  <span className="flex h-5 items-center text-docs-400"><LineIcon name={entry.type} className="size-4" /></span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-sm font-medium tracking-[-0.1px] text-white"><Highlighted text={entry.title} query={query} /></span>
                    <span className="flex min-w-0 items-center gap-1 text-xs text-docs-400">
                      {entry.trail.map((step, position) => <span key={position} className="flex min-w-0 items-center gap-1">{position > 0 && <LineIcon name="separator" strokeWidth={2} className="size-2.5" />}<span className="truncate"><Highlighted text={step} query={query} /></span></span>)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div aria-hidden className="mx-1.5 mb-1.5 hidden items-center justify-between border-t pt-2.5 pr-2 pb-1.5 pl-1.5 text-xs font-medium sm:flex border-white/10 text-docs-400">
              <span className="flex items-center gap-4">
                <Hint text="Select"><LineIcon name="arrow-up" className="size-3.5 [&_path]:stroke-none" /><LineIcon name="arrow-down" className="-ml-1.5 size-3.5 [&_path]:stroke-none" /></Hint>
                <Hint text="Open"><LineIcon name="return" className="size-3.5 [&_path]:stroke-none" /></Hint>
              </span>
              <Hint text="Close"><LineIcon name="escape" className="size-3.5 [&_path]:stroke-none" /></Hint>
            </div>
          </>
        )}
        {entries && query.trim() !== '' && results.length === 0 && <p role="status" className="px-4 pt-3 pb-6 text-center text-sm text-docs-400">No results found</p>}
      </div>
    </dialog>
  );
}

function Hint({ text, children }: { text: string; children: ReactNode }) {
  return <span className="flex items-center gap-1.5">{children}{text}</span>;
}
