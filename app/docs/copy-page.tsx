import { useEffect, useRef, useState, type ReactNode } from 'react';
import { toMarkdown, type Page } from '~/page';
import { cn } from '#utils';
import { useCopy } from './code';
import { BrandIcon, LineIcon, type BrandIconName } from './icons';

const BORDER = 'border-white/[0.07]';
const BUTTON = 'cursor-pointer border bg-docs-background hover:bg-[color-mix(in_oklab,var(--color-docs-200)_5%,var(--color-docs-background))]';

const ASSISTANTS: readonly { title: string; icon: BrandIconName; url: string }[] = [
  { title: 'Open in ChatGPT', icon: 'chatgpt', url: 'https://chatgpt.com/?hints=search&q=' },
  { title: 'Open in Claude', icon: 'claude', url: 'https://claude.ai/new?q=' },
  { title: 'Open in Perplexity', icon: 'perplexity', url: 'https://www.perplexity.ai/search?q=' },
];

async function viewMarkdown(page: Page) {
  const tab = window.open('', '_blank');
  const url = URL.createObjectURL(new Blob([await toMarkdown(page)], { type: 'text/plain;charset=utf-8' }));
  if (tab) tab.location.href = url;
}

/** Other sites cannot read a page that runs on this computer. */
const isPublic = () => !/^(localhost$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)/.test(window.location.hostname);

const openAssistant = (url: string) => window.open(url + encodeURIComponent(`Read from ${window.location.href} so I can ask questions about it.`), '_blank', 'noopener');

export function CopyPage({ page, className }: { page: Page; className?: string }) {
  const { isCopied, copy } = useCopy(() => toMarkdown(page));
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    menuRef.current?.querySelector('button')?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  function moveFocus(step: number) {
    const items = [...(menuRef.current?.querySelectorAll('button') ?? [])];
    const index = items.findIndex((item) => item === document.activeElement);
    items.at((index + step) % items.length)?.focus();
  }

  function closeMenu() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  const choose = (run: () => void) => () => {
    closeMenu();
    run();
  };

  return (
    <div
      ref={rootRef}
      className={cn('relative flex shrink-0 items-center', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (isOpen && (event.key === 'Escape' || event.key === 'Tab')) closeMenu();
        if (!isOpen || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
        event.preventDefault();
        moveFocus(event.key === 'ArrowDown' ? 1 : -1);
      }}
    >
      <button type="button" onClick={copy} className={cn('flex h-[35.6px] items-center gap-2 rounded-l-xl px-3 text-sm font-medium text-docs-300', BUTTON, BORDER, 'border-r-0')}>
        <LineIcon name={isCopied ? 'check' : 'copy'} className="size-4" />
        <span className="grid"><span className={cn('col-start-1 row-start-1', isCopied && 'invisible')}>Copy page</span>{isCopied && <span className="col-start-1 row-start-1">Copied</span>}</span>
      </button>
      <button ref={triggerRef} type="button" aria-label="More actions" aria-haspopup="menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className={cn('group flex h-[35.6px] w-[34px] items-center justify-center rounded-r-xl', BUTTON, BORDER)}>
        <LineIcon name="chevron-right" strokeWidth={2} className={cn('size-3 transition-transform text-docs-600 group-hover:text-docs-400', isOpen ? '-rotate-90' : 'rotate-90')} />
      </button>
      {isOpen && (
        <div ref={menuRef} role="menu" className={cn('absolute top-full right-0 z-20 mt-1 flex w-[269px] flex-col rounded-2xl border p-1 max-sm:right-auto max-sm:left-0 bg-docs-background shadow-none', BORDER)}>
          <MenuItem title="Copy page" text="Copy page as Markdown for LLMs" icon={<LineIcon name="copy" className="size-4" />} onClick={choose(copy)} />
          <MenuItem title="View as Markdown" text="View this page as plain text" icon={<LineIcon name="markdown" className="size-4" />} external onClick={choose(() => void viewMarkdown(page))} />
          {isPublic() && ASSISTANTS.map(({ title, icon, url }) => <MenuItem key={title} title={title} text="Ask questions about this page" icon={<BrandIcon name={icon} className="size-4" />} external onClick={choose(() => openAssistant(url))} />)}
        </div>
      )}
    </div>
  );
}

function MenuItem({ title, text, icon, external, onClick }: { title: string; text: string; icon: ReactNode; external?: boolean; onClick: () => void }) {
  return (
    <button type="button" role="menuitem" tabIndex={-1} onClick={onClick} className="flex cursor-pointer items-start gap-1 rounded-xl p-1.5 text-left text-sm outline-none text-white/50 hover:bg-docs-200/5 hover:text-white/75 focus:bg-docs-200/5 focus:text-white/75">
      <span className={cn('mt-1 rounded-md border p-1.5', BORDER)}>{icon}</span>
      <span className="flex min-w-0 flex-col px-1">
        <span className="flex items-center gap-1 font-medium text-docs-300">{title}{external && <LineIcon name="external" strokeWidth={2} className="size-2.5 text-docs-400" />}</span>
        <span className="text-xs text-docs-400">{text}</span>
      </span>
    </button>
  );
}
