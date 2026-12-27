import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { useHighlight } from '#components/code-block';
import { Icon, type IconName } from '#components/icon';
import { Popout } from '#components/popout';
import { Spinner } from '#components/spinner';
import { Tooltip } from '#components/tooltip';

export interface AttachmentTextProps {
  /** The file name. Its ending picks the language of the colors. */
  name: string;
  /** The size as you want it written, such as `2.4 KB`. */
  fileSize: string;
  /** The text of the file. Six lines are drawn at first, and 100 when it is open. Leave it out while it loads. */
  content?: string;
  /** The language of the colors, such as `ts`, in place of the one the name stands for. */
  language?: string;
  /** Breaks lines that are too long. Without it, they scroll sideways. */
  wrap?: boolean;
  /** The size of what is not loaded, such as `48 KB`. Discord loads the first 50 KB. */
  bytesLeft?: string;
  /** Your own drawing of the text, in place of the code. Discord draws a Markdown file with its headings and lists. */
  rendered?: ReactNode | ((text: string, remainder: string) => ReactNode);
  /** Leaves out the space above that separates it from the text of a message. */
  flush?: boolean;
  /** Starts with 100 lines in place of six. */
  defaultExpanded?: boolean;
  /** What the button with the angle brackets opens. In Discord that is a list of languages. */
  languageMenu?: ReactNode;
  /** What the button with the three dots opens, such as a ContextMenu with Download and Wrap Text. */
  moreMenu?: ReactNode;
  /** Called by the button that opens the file over the whole window. */
  onView?: () => void;
}

const COLLAPSED_LINES = 6;
const EXPANDED_LINES = 100;

const linesOf = (count: number) => `${count} ${count === 1 ? 'line' : 'lines'}`;

export function AttachmentText({ name, fileSize, content, language = name.split('.').at(-1), wrap = true, bytesLeft, rendered, flush, defaultExpanded = false, languageMenu, moreMenu, onView }: AttachmentTextProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const lines = content?.split('\n') ?? [];
  const limit = isExpanded ? EXPANDED_LINES : COLLAPSED_LINES;
  const text = lines.slice(0, limit).join('\n');
  const remainder = rest(lines.length - limit, isExpanded, bytesLeft);
  const count = `${bytesLeft ? 'More than ' : ''}${linesOf(lines.length)}`;
  const toggleLabel = `${isExpanded ? 'Collapse' : 'Expand'} (${count})`;
  return (
    <div data-discord-nonvisual className={cn('grid w-full max-w-[50vw] min-w-[302px]', !flush && 'mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1')}>
      <div className={cn('dc-scrollbar min-h-[118px] overflow-x-hidden overflow-y-auto rounded-t-[8px] border border-dc-border-subtle bg-dc-background-base-lower', isExpanded || rendered ? 'max-h-[500px]' : 'max-h-[126px]')}>
        {content === undefined ? <div className="flex h-[116px] items-center justify-center"><Spinner /></div> : typeof rendered === 'function' ? rendered(text, remainder) : (rendered ?? <Code text={text + remainder} language={language} wrap={wrap} />)}
      </div>
      <div role="group" aria-label="Plaintext file preview controls" className="flex min-w-0 items-center rounded-b-[8px] border border-t-0 border-dc-border-subtle bg-dc-background-surface-high p-3 text-dc-text">
        {(isExpanded || lines.length > limit) && (
          <Button variant="secondary" size="md" icon={isExpanded ? 'chevron-small-up' : 'chevron-small-down'} label={toggleLabel} className="mr-2" onClick={() => setIsExpanded(!isExpanded)} />
        )}
        <div className="min-w-0">
          <Tooltip label={`${name} (${fileSize})`}><div className="truncate text-[14px]/[18px]">{name}</div></Tooltip>
          <div className="text-[12px]/[16px] text-dc-text-subtle">{fileSize}</div>
        </div>
        <div className="min-w-4 flex-[200_0_auto]" />
        <TextControl icon="angle-brackets" label="Change language" menu={languageMenu} side="left" />
        {content !== undefined && <TextControl icon="maximize" label="View whole file" className="ml-4" onClick={onView} />}
        <TextControl icon="more-horizontal" label="More" menu={moreMenu} side="top" className="mr-1 ml-4" />
      </div>
    </div>
  );
}

function rest(lineCount: number, isExpanded: boolean, bytesLeft: string | undefined): string {
  if (bytesLeft) return `... (${bytesLeft} left)`;
  return isExpanded && lineCount > 0 ? `\n... (${linesOf(lineCount)} left)` : '';
}

function Code({ text, language, wrap }: { text: string; language: string | undefined; wrap: boolean }) {
  const { html, isPending, isFailed } = useHighlight(text, language);
  const className = cn(
    'mx-2 mt-2 block min-h-[100px] overflow-x-auto p-2 font-dc-mono text-[14px]/[16px] text-dc-text-code [tab-size:4]',
    '[&::-webkit-scrollbar]:size-1 [&::-webkit-scrollbar-track]:mx-[0.5em] [&::-webkit-scrollbar-thumb]:cursor-move [&::-webkit-scrollbar-thumb]:rounded-[2px] [&::-webkit-scrollbar-thumb]:bg-dc-primary-800/60',
    wrap && 'wrap-break-word whitespace-pre-wrap',
  );
  return (
    <pre>
      {html ? <code className={className} dangerouslySetInnerHTML={{ __html: html }} /> : <code className={className} data-discord-pending={isPending || undefined} data-discord-failed={isFailed || undefined}>{text}</code>}
    </pre>
  );
}

function TextControl({ icon, label, menu, side, className, onClick }: { icon: IconName; label: string; menu?: ReactNode; side?: 'left' | 'top'; className?: string; onClick?: () => void }) {
  const button = (
    <button type="button" aria-label={label} className={cn('dc-focus-ring flex shrink-0 cursor-pointer rounded-[4px]', className)} onClick={onClick}>
      <Icon name={icon} size={18} />
    </button>
  );
  const labelled = <Tooltip label={label}>{button}</Tooltip>;
  return menu ? <Popout side={side} content={menu}>{labelled}</Popout> : labelled;
}
