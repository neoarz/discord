import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Markdown } from '#components/markdown';
import { messageDirection } from './message-context';

export interface MessageForwardProps {
  /** The forwarded text, in Discord Markdown. */
  content?: string;
  /** The line at the bottom that leads to the original message. */
  source?: {
    /** The server or channel the message came from. */
    readonly name: string;
    /** A small picture of the server before the name. */
    readonly iconUrl?: string;
    /** When the original was sent, such as `11:02 AM`. */
    readonly time: string;
  };
  /** Called by that line. */
  onSourceClick?: () => void;
  /** The forwarded embeds, attachments and pictures, below the text. */
  children?: ReactNode;
}

/** A forwarded message. It is the content of a Message. */
export function MessageForward({ content, source, onSourceClick, children }: MessageForwardProps) {
  return (
    <div className="flex w-full">
      <div className="mr-3 w-1 shrink-0 rounded-[2px] bg-dc-border-subtle" />
      <div className="flex min-w-0 grow flex-col">
        <div className="mt-0.5 mb-1 flex items-center gap-1 self-start text-[14px]/[18px] font-semibold text-dc-text-muted italic">
          <Icon name="arrow-angle-right-up" size={16} className="shrink-0" />
          Forwarded
        </div>
        {content !== undefined && <Markdown className={cn('font-(--dc-weight-body)', messageDirection(content))} jumboEmoji>{content}</Markdown>}
        {children && <div className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-1 py-0.5">{children}</div>}
        {source && (
          <button type="button" className="dc-focus-ring group/source mt-1 flex max-w-full cursor-pointer items-center gap-1 self-start rounded-[4px] py-px text-[14px]/[18px] font-medium text-dc-text-muted hover:bg-dc-interactive-background-hover" onClick={onSourceClick}>
            {source.iconUrl && <img className="size-4 shrink-0 rounded-[4px] object-cover" src={source.iconUrl} alt="" />}
            <span className="overflow-hidden text-ellipsis whitespace-pre group-hover/source:text-dc-interactive-text-hover">{`${source.name}  •  ${source.time}`}</span>
            <Icon name="chevron-small-right" size={12} className="shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
