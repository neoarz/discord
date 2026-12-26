import { Suspense, use, useState } from 'react';
import { useHighlight } from '#components/code-block';
import { cn, copyText } from '#utils';
import { LineIcon } from './icons';

const COPIED_MS = 2000;

export function useCopy(load: () => Promise<string>) {
  const [isCopied, setIsCopied] = useState(false);
  async function copy() {
    await copyText(await load());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_MS);
  }
  return { isCopied, copy: () => void copy() };
}

export interface CodeProps {
  language: string;
  load: () => Promise<string>;
  bare?: boolean;
}

export function Code(props: CodeProps) {
  return <Suspense><LoadedCode {...props} /></Suspense>;
}

function LoadedCode({ language, load, bare }: CodeProps) {
  const code = use(load());
  const { html, isPending } = useHighlight(code, language);
  const { isCopied, copy } = useCopy(load);
  return (
    <div className={cn('docs-code group/code relative overflow-hidden bg-docs-code pr-12', bare ? 'border-t border-white/10' : 'mt-5 mb-8 rounded-2xl border border-white/10')}>
      <button type="button" aria-label="Copy the contents from the code block" onClick={copy} className={cn('absolute top-3 right-4 z-10 flex size-6.5 cursor-pointer items-center justify-center rounded-md bg-docs-code', isCopied ? 'text-docs-primary-light' : 'text-white/40 hover:text-white/60')}>
        <LineIcon name={isCopied ? 'check' : 'copy'} strokeWidth={isCopied ? 2.5 : 1.5} className="size-4" />
      </button>
      <pre className="max-h-[36rem] overflow-auto py-3.5 pr-2 pl-4 font-docs-mono text-sm leading-6 text-dc-text-code [scrollbar-width:thin]">
        {html ? <code className="block w-max min-w-full" dangerouslySetInnerHTML={{ __html: html }} /> : <code className="block w-max min-w-full" data-discord-pending={isPending || undefined}>{code}</code>}
      </pre>
    </div>
  );
}
