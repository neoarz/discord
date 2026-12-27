import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { toId } from '~/groups';
import { loadExampleCode } from '~/example-code';
import { parseInline } from '~/markdown';
import type { Block, CodeText, Page, PageLink, PageSection } from '~/page';
import { cn } from '#utils';
import { Code } from './code';
import { CopyPage } from './copy-page';
import { DiscordIcon, LineIcon, SolidIcon } from './icons';
import { Preview } from './preview';
import type { DocsTheme } from './theme';

const LINK = 'border-b font-semibold hover:border-b-2 border-docs-primary-light text-docs-50';

export function Article({ page, theme }: { page: Page; theme: DocsTheme }) {
  return (
    <main className="min-w-0 flex-1 px-5 pt-6 lg:pt-10 lg:pl-24">
      <div className="mx-auto flex max-w-5xl flex-row-reverse gap-x-12">
        {page.sections.length > 0 && <TableOfContents key={page.path} page={page} />}
        <div className="w-full min-w-0 text-docs-400">
          <header>
            <p className="mt-0.5 mb-2.5 text-sm text-docs-400">{page.group}</p>
            <div className="flex min-w-0 items-center gap-2">
              <h1 className="text-3xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-4xl text-docs-200">{page.title}</h1>
              <CopyPage page={page} className="ml-auto max-sm:hidden" />
            </div>
            <p className="mt-2 text-lg leading-[1.75rem] text-pretty">{page.description}</p>
            <CopyPage page={page} className="mt-3 sm:hidden" />
          </header>
          <div className="mt-8 mb-14 leading-[1.75]">
            {page.intro.map((block, index) => <BlockView key={`${block.type}-${index}`} block={block} theme={theme} />)}
            {page.sections.map((section) => (
              <section key={section.title} aria-labelledby={toId(section.title)}>
                <Heading section={section} />
                {section.blocks.map((block, index) => <BlockView key={`${block.type}-${index}`} block={block} theme={theme} />)}
              </section>
            ))}
          </div>
          <Pager page={page} />
          <footer className="mt-22 flex gap-6 border-t pt-10 pb-28 border-docs-800/50">
            <a href="https://github.com/discord" target="_blank" rel="noreferrer" aria-label="github"><SolidIcon name="github" className="size-5 bg-docs-500 hover:bg-docs-400" /></a>
          </footer>
        </div>
      </div>
    </main>
  );
}

function Heading({ section: { title, level } }: { section: PageSection }) {
  const id = toId(title);
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <Tag id={id} className={cn('group relative scroll-mt-[8.5rem] font-semibold text-white', level === 2 ? 'mt-12 mb-4.5 text-2xl leading-8 tracking-tight' : 'mt-[1.6em] mb-[0.6em] text-base leading-6')}>
      <a href={`#${id}`} aria-label={`Link to ${title}`} className="absolute -left-10 hidden h-full items-center pr-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 lg:flex">
        <span className="flex size-6 items-center justify-center rounded-md ring-1 bg-docs-background text-docs-400 ring-docs-700/50"><LineIcon name="heading" className="size-3" /></span>
      </a>
      {title}
    </Tag>
  );
}

function BlockView({ block, theme }: { block: Block; theme: DocsTheme }) {
  if (block.type === 'text') return <p className="my-5">{inline(block.text)}</p>;
  if (block.type === 'code') return <Code code={block.code} />;
  if (block.type === 'list') return <ul className="my-5 list-disc marker:text-docs-600">{block.items.map((item) => <li key={item} className="my-2 ml-6 pl-1.5">{inline(item)}</li>)}</ul>;
  if (block.type === 'callout') return <Callout variant={block.variant}>{inline(block.text)}</Callout>;
  if (block.type === 'table') return <Table columns={block.columns} rows={block.rows} />;
  if (block.type === 'example') {
    return (
      <>
      <div className="relative mt-5 mb-3 rounded-2xl p-2 bg-docs-800/25 max-sm:-mx-4 max-sm:p-1.5">
        <Preview name={block.name} theme={theme} />
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
      </div>
      <Accordion title="Example Code" note={block.name}><ExampleCode name={block.name} /></Accordion>
      </>
    );
  }
  if (block.type === 'cards') {
    return (
      <ul className="grid gap-x-4 sm:grid-cols-2">
        {block.cards.map(({ path, title, description, icon }) => (
          <li key={title} className="flex">
            <Link prefetch="intent" to={path} className="group my-2 w-full rounded-2xl border px-6 py-5 border-white/10 bg-docs-background hover:border-docs-primary-light">
              <DiscordIcon paths={icon} className="size-6 text-white" />
              <h3 className="mt-4 text-base leading-6 font-semibold text-white">{title}</h3>
              <p className="mt-1 text-base leading-6 text-docs-400">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return block satisfies never;
}

/** With three columns, a phone shows each row as a block, so that the last column is not out of sight. */
function Table({ columns, rows }: { columns: readonly string[]; rows: readonly (readonly string[])[] }) {
  const isWide = columns.length > 2;
  return (
    <div className="my-4 overflow-x-auto py-4 [scrollbar-width:thin]">
      <table className={cn('w-full text-left text-sm leading-5', isWide && 'max-sm:block')}>
        <thead className={cn('border-b border-docs-line text-white', isWide && 'max-sm:sr-only')}>
          <tr>{columns.map((column) => <th key={column} className="px-2 pb-2 font-semibold first:pl-0">{column}</th>)}</tr>
        </thead>
        <tbody className={cn('text-docs-400', isWide && 'max-sm:block')}>
          {rows.map((row) => (
            <tr key={row[0]} className={cn('border-b border-docs-line', isWide && 'max-sm:block max-sm:space-y-1.5 max-sm:py-3')}>
              {row.map((cell, index) => <td key={columns[index]} className={cn('min-w-[150px] p-2 align-baseline [overflow-wrap:break-word] first:pl-0', isWide && 'max-sm:block max-sm:min-w-0 max-sm:p-0 max-sm:first:font-semibold max-sm:first:text-docs-200')}>{inline(cell)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExampleCode({ name }: { name: string }) {
  const [code, setCode] = useState<CodeText>();
  useEffect(() => void loadExampleCode(name).then(setCode), [name]);
  return code && <Code code={code} bare />;
}

const CALLOUTS = {
  info: { icon: 'info', label: 'Info', className: 'border-neutral-700 bg-white/10 text-neutral-300' },
  warning: { icon: 'warning', label: 'Warning', className: 'border-yellow-900 bg-yellow-600/20 text-yellow-300' },
} as const;

function Callout({ variant, children }: { variant: keyof typeof CALLOUTS; children: ReactNode }) {
  const { icon, label, className } = CALLOUTS[variant];
  return (
    <div role="note" aria-label={label} className={cn('my-4 flex gap-3 rounded-2xl border px-5 py-4 [&_:is(a,code,strong)]:text-current!', className)}>
      <LineIcon name={icon} className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 text-sm leading-5">{children}</div>
    </div>
  );
}

function Accordion({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details onToggle={({ currentTarget }) => setIsOpen(currentTarget.open)} className="group/details mb-8 overflow-hidden rounded-2xl border border-white/10 bg-docs-code">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3.5 outline-docs-primary focus-visible:outline-2 focus-visible:-outline-offset-2 hover:bg-docs-800 [&::-webkit-details-marker]:hidden">
        <LineIcon name="caret" className="size-3 shrink-0 -rotate-90 transition-transform duration-200 group-open/details:rotate-0 text-docs-400" />
        <SolidIcon name="code" className="size-4 bg-docs-100" />
        <span className="shrink-0 leading-6 font-medium text-docs-200">{title}</span>
        <code className="ml-auto truncate font-docs-mono text-xs text-docs-500">{note}</code>
      </summary>
      {isOpen && children}
    </details>
  );
}

function inline(source: string): ReactNode {
  return parseInline(source).map((part, index) => {
    if (part.type === 'code') return <code key={index} className="rounded-md px-2 py-0.5 font-docs-mono text-[0.875em] font-medium [overflow-wrap:anywhere] bg-white/5 text-docs-200">{part.text}</code>;
    if (part.type === 'strong') return <strong key={index} className="font-semibold text-docs-50">{part.text}</strong>;
    if (part.type !== 'link') return part.text;
    if (part.href.startsWith('/')) return <Link key={index} prefetch="intent" to={part.href} className={LINK}>{part.text}</Link>;
    return <a key={index} href={part.href} className={LINK} {...(part.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{part.text}</a>;
  });
}

function useCurrentHeading(ids: readonly string[]): string | undefined {
  const [current, setCurrent] = useState(ids[0]);
  const key = ids.join(' ');
  useEffect(() => {
    const update = () => {
      const headings = key.split(' ').flatMap((id) => document.getElementById(id) ?? []);
      const isAtEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < 170);
      setCurrent((isAtEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]))?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [key]);
  return current;
}

/** `Channel List Voice User Structure` on the page of the Channel List is `Voice User Structure`. */
function shortTitle(title: string, page: Page): string {
  const rest = title.startsWith(`${page.title} `) ? title.slice(page.title.length + 1) : title;
  return rest === 'Structure' ? title : rest;
}

function TableOfContents({ page }: { page: Page }) {
  const { sections } = page;
  const current = useCurrentHeading(sections.map(({ title }) => toId(title)));
  const listRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector('[aria-current=location]');
    if (!list || !link || !list.clientHeight) return;
    const bounds = list.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < bounds.top || item.bottom > bounds.bottom) list.scrollTop += item.top - bounds.top - list.clientHeight / 2;
  }, [current]);

  return (
    <nav ref={listRef} aria-label="On this page" className="sticky top-[9.5rem] hidden max-h-[calc(100vh-9.5rem)] w-[19rem] shrink-0 self-start overflow-y-auto pb-4 pl-10 text-sm leading-6 [scrollbar-width:none] xl:block">
      <h2 className="flex items-center font-semibold text-docs-300"><LineIcon name="contents" strokeWidth={2} className="mr-2 size-3" />On this page</h2>
      <ul>
        {sections.map(({ title, level }) => {
          const isCurrent = toId(title) === current;
          return <li key={title}><a href={`#${toId(title)}`} aria-current={isCurrent ? 'location' : undefined} className={cn('block py-1 font-medium', level === 3 && 'pl-4', isCurrent ? '[text-shadow:-0.2px_0_0_currentColor,0.2px_0_0_currentColor] text-docs-primary-light' : 'text-docs-400 hover:text-docs-300')}>{shortTitle(title, page)}</a></li>;
        })}
      </ul>
    </nav>
  );
}

function Pager({ page }: { page: Page }) {
  const { previous, next } = page;
  return (
    <nav aria-label="Pagination" className="grid gap-4 lg:grid-cols-2">
      {previous ? <PagerLink page={previous} /> : <span className="max-lg:hidden" />}
      {next && <PagerLink page={next} isNext />}
    </nav>
  );
}

function PagerLink({ page, isNext }: { page: PageLink; isNext?: boolean }) {
  const chevron = <LineIcon name={isNext ? 'chevron-right' : 'chevron-left'} strokeWidth={2} className="size-2.5 text-docs-600" />;
  return (
    <Link prefetch="intent" to={page.path} rel={isNext ? 'next' : 'prev'} className={cn('min-w-0 space-y-1 rounded-xl border px-4 py-3 border-docs-800/70 hover:border-docs-700', isNext && 'text-right')}>
      <span className="block truncate leading-6 font-medium text-docs-200">{page.title}</span>
      <span className={cn('flex items-center gap-x-1 text-sm font-medium text-docs-400', isNext && 'justify-end')}>{!isNext && chevron}{isNext ? 'Next' : 'Previous'}{isNext && chevron}</span>
    </Link>
  );
}
