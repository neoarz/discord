import { Fragment, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { cn, isImageUrl } from '#utils';
import { CodeBlock } from '#components/code-block';
import { Emoji } from '#components/emoji';
import { EmojiPopout } from '#components/emoji-popout';
import { Mention } from '#components/mention';
import { Tooltip } from '#components/tooltip';
import { formatTimestamp, relative, tickInterval } from './markdown-timestamp';
import { parseMarkdown, toPlainText, type MarkdownNode, type MarkdownType } from './markdown-parser';

type NodeOf<Type extends MarkdownNode['type']> = Extract<MarkdownNode, { readonly type: Type }>;

const LINK_CLASS = 'dc-focus-ring rounded-[4px] text-dc-text-link hover:underline';

const SPOILER_BLOCKS = cn(
  '[&_:is(h1,h2,h3,li,small)>span]:rounded-[4px] [&_:is(h1,h2,h3,li,small)>span]:box-decoration-clone [&_:is(h1,h2,h3,li,small)>span]:bg-(--cover)',
  '[&_blockquote]:relative [&_:is(blockquote,pre>div)]:before:absolute [&_:is(blockquote,pre>div)]:before:inset-0 [&_:is(blockquote,pre>div)]:before:rounded-[4px] [&_:is(blockquote,pre>div)]:before:bg-(--cover) [&_:is(blockquote,pre>div)]:before:pointer-events-none',
);

function Spoiler({ children }: { children: ReactNode }) {
  const [isRevealed, setIsRevealed] = useState(false);
  if (isRevealed) return <span className={cn('rounded-[4px] box-decoration-clone [--cover:var(--dc-background-mod-subtle)] bg-(--cover)', SPOILER_BLOCKS)}>{children}</span>;
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label="Spoiler"
      className="dc-focus-ring cursor-pointer rounded-[4px] box-decoration-clone [--cover:var(--dc-spoiler-hidden-background)] bg-(--cover) transition-colors duration-200 hover:[--cover:var(--dc-spoiler-hidden-background-hover)]"
      aria-expanded={false}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setIsRevealed(true);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        event.stopPropagation();
        setIsRevealed(true);
      }}
    >
      <span
        inert
        className={cn(
          'pointer-events-none text-transparent [&_span]:opacity-0 [&_code]:opacity-0 [&_a]:opacity-0 [&_li]:marker:text-dc-text',
          SPOILER_BLOCKS,
          '[&_:is(h1,h2,h3,li,small)>span]:text-transparent! [&_:is(h1,h2,h3,li,small)>span]:opacity-100!',
        )}
      >{children}</span>
    </span>
  );
}

const HEADINGS = [
  { Tag: 'h1', className: 'text-[24px]/[1.375em]' },
  { Tag: 'h2', className: 'text-[20px]/[1.375em]' },
  { Tag: 'h3', className: 'text-[16px]/[1.375em] first:mt-(--dc-first-heading,4px)' },
] as const;

function Heading({ level, content }: NodeOf<'heading'>) {
  const { Tag, className } = HEADINGS[level - 1] ?? HEADINGS[2];
  return <Tag className={cn('mt-4 mb-2 font-semibold text-dc-text-strong first:mt-(--dc-first-heading,8px) last:mb-(--dc-first-heading,8px)', className)}><span>{renderNodes(content)}</span></Tag>;
}

function List({ start, items }: NodeOf<'list'>) {
  const content = items.map((item, index) => <li key={index} className="mb-1 whitespace-break-spaces"><span>{renderNodes(item)}</span></li>);
  if (start === undefined) return <ul className="mt-1 ml-4 list-disc [ol_&]:list-[circle] [ul_&]:list-[circle]">{content}</ul>;
  const digits = String(start + items.length - 1).length;
  const style: CSSProperties & { '--dc-digits': number; '--dc-before-first': number } = { '--dc-digits': digits, '--dc-before-first': start - 1 };
  return <ol start={start} className="mt-1 ml-[calc(0.4em+var(--dc-digits)*0.6em)] list-decimal" style={style}>{content}</ol>;
}

function Quote({ content }: { content: readonly MarkdownNode[] }) {
  return (
    <div className="my-1 flex">
      <div className="w-1 shrink-0 rounded-[4px] bg-dc-spine" />
      <blockquote className="max-w-[90%] text-dc-text-subtle min-w-0 pr-2 pl-3 [&_pre]:max-w-full">{renderNodes(content)}</blockquote>
    </div>
  );
}

function Link({ url, title, content }: NodeOf<'link'>) {
  const words = toPlainText(content);
  const isMasked = title !== undefined || words !== url;
  return <a className={LINK_CLASS} href={url} title={isMasked ? `${title ?? words}\n\n(${url})` : url}>{renderNodes(content)}</a>;
}

function RelativeTime({ target }: { target: number }) {
  const [, update] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => update((tick) => tick + 1), tickInterval(target));
    return () => clearInterval(timer);
  }, [target]);
  return relative(target);
}

const subscribeToNothing = () => () => {};

/** A server knows neither the time zone nor the time of the reader, so it writes the full date in UTC. */
function UnixTime({ seconds, format }: NodeOf<'unix-time'>) {
  const isInBrowser = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const words = isInBrowser ? formatTimestamp(seconds, format) : formatTimestamp(seconds, 'f', 'UTC');
  return words && <Timestamp {...words} />;
}

function Timestamp({ time, date, relativeTo }: Omit<NodeOf<'timestamp'>, 'type'> & { relativeTo?: number }) {
  const text = <span className="rounded-[3px] bg-dc-background-mod-normal px-0.5">{relativeTo === undefined ? time : <RelativeTime target={relativeTo} />}</span>;
  return date ? <Tooltip label={date} className="max-w-none">{text}</Tooltip> : text;
}

function renderNode(node: MarkdownNode, type?: MarkdownType): ReactNode {
  switch (node.type) {
    case 'text': return <span>{node.content}</span>;
    case 'strong': return <strong className="font-bold">{renderNodes(node.content, type)}</strong>;
    case 'em': return <em>{renderNodes(node.content, type)}</em>;
    case 'u': return <u>{renderNodes(node.content, type)}</u>;
    case 's': return <s>{renderNodes(node.content, type)}</s>;
    case 'spoiler': return <Spoiler>{renderNodes(node.content, type)}</Spoiler>;
    case 'inline-code': return <code className="my-[-0.2em] rounded-[4px] border border-dc-border-normal bg-dc-background-code px-[0.2em] font-dc-mono text-[85%]/[18px] whitespace-pre-wrap">{node.content}</code>;
    case 'code-block': return <CodeBlock language={node.language || undefined}>{node.content}</CodeBlock>;
    case 'subtext': return <small className="block text-[length:var(--dc-small,14px)] leading-[1.375em] text-dc-text-subtle"><span>{renderNodes(node.content, type)}</span></small>;
    case 'heading': return <Heading {...node} />;
    case 'list': return <List {...node} />;
    case 'quote': return <Quote content={node.content} />;
    case 'link': return <Link {...node} />;
    case 'attachment': return type === 'preview'
      ? <Mention preview type="attachment" name={node.name} />
      : <a href={node.url} className="dc-focus-ring cursor-pointer"><Mention type="attachment" name={node.name} tabIndex={undefined} /></a>;
    case 'mention': return <Mention preview={type === 'preview'} unresolved={node.unresolved} type={node.mention} name={node.name} color={node.color} channelType={node.channelType} />;
    case 'timestamp': return <Timestamp {...node} />;
    case 'unix-time': return <UnixTime {...node} />;
    case 'emoji': return <Emoji value={node.value} name={node.name} popout={type !== 'voice-status' && node.name && <EmojiPopout name={node.name} value={node.value} description={emojiDescription(node.value)} />} />;
    case 'paragraph': return <p>{renderNodes(node.content, type)}</p>;
    case 'newline': return '\n';
    case 'break': return <br />;
  }
}

function renderNodes(nodes: readonly MarkdownNode[], type?: MarkdownType): ReactNode {
  return nodes.map((node, index) => <Fragment key={index}>{renderNode(node, type)}</Fragment>);
}

/** In a reply line, headings and lists stand between the words. */
const SINGLE_LINE_CLASS = cn(
  '[&_small]:inline [&_small]:text-[length:inherit] [&_small]:leading-[inherit] [&_small]:text-inherit [&_small]:after:content-["_"]',
  '[&_:is(h1,h2,h3)]:m-0! [&_:is(h1,h2,h3)]:inline [&_:is(h1,h2,h3)]:pr-4 [&_:is(h1,h2,h3)]:text-[length:inherit] [&_:is(h1,h2,h3)]:leading-[1.25em] [&_:is(h1,h2,h3)]:whitespace-normal [&_:is(h1,h2,h3)]:text-inherit',
  '[&_:is(ol,ul)]:m-0 [&_:is(ol,ul)]:inline [&_:is(ol,ul)]:pr-2 [&_li]:inline [&_li]:pr-2 [&_li]:before:pr-1 [&_ul>li]:before:content-["•"] [&_li_ul>li]:before:px-1 [&_li_ul>li]:before:text-[10px] [&_li_ul>li]:before:content-["○"]',
  '[&_ol]:[counter-reset:dc-item_var(--dc-before-first)] [&_ol>li]:[counter-increment:dc-item] [&_ol>li]:before:content-[counter(dc-item)"."]',
);
const MAX_JUMBO_EMOJI = 30;

function hasOnlyEmoji(nodes: readonly MarkdownNode[]): boolean {
  const emojiCount = nodes.filter(({ type }) => type === 'emoji').length;
  return emojiCount > 0 && emojiCount <= MAX_JUMBO_EMOJI && nodes.every((node) => node.type === 'emoji' || (node.type === 'text' && node.content.trim() === ''));
}

export interface MarkdownProps {
  /** The text, in Discord Markdown. Mentions use names in place of IDs, such as `<@neo>`. */
  children: string;
  /** Where the text is. Discord allows less formatting in some places than in others. */
  type?: MarkdownType;
  /** Classes for the box around the text. */
  className?: string;
  /** Draws emoji at 48 pixels when the text has nothing else, as in a message. It works for up to 30 emoji. */
  jumboEmoji?: boolean;
  /** Drawn right before the text, on the same line. */
  prefix?: ReactNode;
  /** Drawn right after the text, such as the word edited. */
  suffix?: ReactNode;
}

export function Markdown({ children, type = 'message', className, jumboEmoji, prefix, suffix }: MarkdownProps) {
  const nodes = parseMarkdown(children, type);
  const isJumbo = jumboEmoji && hasOnlyEmoji(nodes);
  const isSingleLine = type === 'reply' || type === 'thread-preview' || type === 'preview';
  return (
    <div className={cn('min-w-0 whitespace-break-spaces wrap-break-word', isSingleLine && SINGLE_LINE_CLASS, isJumbo && '[&_.dc-emoji]:size-12 [&_.dc-emoji]:align-middle', className)}>
      {prefix}
      {renderNodes(nodes, type)}
      {suffix}
    </div>
  );
}

export interface MarkdownInlineProps {
  /** The text, in Discord Markdown. */
  children: string;
  /** Where the text is. Choose a place without headings, lists and quotes to get only inline elements. */
  type?: MarkdownType;
}

/** The same formatting without an element around it, for text inside a line. */
export function MarkdownInline({ children, type = 'reply' }: MarkdownInlineProps) {
  return <>{renderNodes(parseMarkdown(children, type), type)}</>;
}

function emojiDescription(value: string): string {
  return isImageUrl(value) ? 'This emoji is from this server. You can use it everywhere.' : 'A default emoji. You can use this emoji everywhere on Discord.';
}
