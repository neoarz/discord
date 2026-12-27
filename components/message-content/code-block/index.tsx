import { useEffect, useState } from 'react';
import { cn, copyText } from '#utils';
import { Icon } from '#components/icon';
import { CodeBlockAnsi } from './code-block-ansi';
import { highlight, isColored, languageName } from './code-block-highlight';

export interface HighlightedCode {
  /** Undefined until it is colored, for a language Discord does not know, and when the highlighter could not load. */
  readonly html?: string;
  readonly isPending: boolean;
  /** The highlighter could not load. */
  readonly isFailed: boolean;
}

/** Discord's coloring, for code that is not in a CodeBlock. */
export function useHighlight(code: string, language?: string): HighlightedCode {
  const [result, setResult] = useState<{ code: string; language: string; html: string | null; isFailed?: boolean }>();
  const isHighlighted = language !== undefined && isColored(code);
  const current = isHighlighted && result?.code === code && result.language === language ? result : undefined;
  const isPending = isHighlighted && !current;

  useEffect(() => {
    if (language === undefined || !isHighlighted) return;
    let isCurrent = true;
    highlight(code, language).then(
      (html) => isCurrent && setResult({ code, language, html }),
      (error: unknown) => {
        console.error('Could not load the highlighter for code blocks.', error);
        if (isCurrent) setResult({ code, language, html: null, isFailed: true });
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [code, language, isHighlighted]);

  return { html: current?.html ?? undefined, isPending, isFailed: current?.isFailed === true };
}

export interface CodeBlockProps {
  /** The code. */
  children: string;
  /** Any name that works after the three backticks in Discord, such as `ts`, or `ansi` for the color codes of a terminal. Without it, or with an unknown name, the code has no colors. */
  language?: string;
  /** Shows the copy button as if the pointer is over the code, for screenshots. */
  hovered?: boolean;
  /** Classes for the outer box. Without them it is at most 90% wide. */
  className?: string;
}

export function CodeBlock({ children, language, hovered, className }: CodeBlockProps) {
  const isAnsi = language?.toLowerCase() === 'ansi';
  const { html, isPending, isFailed } = useHighlight(children, isAnsi ? undefined : language);

  const codeClass = cn(
    'dc-scrollbar block overflow-x-auto font-dc-mono rounded-[4px] border border-dc-border-normal bg-dc-background-code p-[0.5em] text-[14px]/[18px] whitespace-pre-wrap text-dc-text-code',
    language && `language-${languageName(language)}`,
    html && 'animate-[dc-code-saturate_0.4s_ease-out]',
  );
  return (
    <pre className={cn('mt-1.5 max-w-[90%] font-dc-mono text-[12px]/[16px] whitespace-pre-wrap', className)}>
      <div className="group/code relative max-w-[50vw]">
        <CopyButton text={children} className={cn('absolute top-2 right-1 group-hover/code:block', !hovered && 'hidden')} />
        {html ? (
          <code className={codeClass} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code className={codeClass} data-discord-pending={isPending || undefined} data-discord-failed={isFailed || undefined}>{isAnsi ? <CodeBlockAnsi text={children} /> : children}</code>
        )}
      </div>
    </pre>
  );
}

const COPIED_MS = 2000;

function CopyButton({ text, className }: { text: string; className?: string }) {
  const [isCopied, setIsCopied] = useState(false);

  async function copy() {
    try {
      await copyText(text);
    } catch {
      return;
    }
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_MS);
  }

  return (
    <button type="button" aria-label="Copy" className={cn('z-1 text-dc-text', className)} onClick={() => void copy()}>
      <Icon name={isCopied ? 'checkmark-large' : 'copy'} size={16} />
    </button>
  );
}
