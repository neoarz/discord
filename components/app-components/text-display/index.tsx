import { cn } from '#utils';
import { Markdown } from '#components/markdown';

const TEXT_CLASS = 'dc-app-component font-(--dc-weight-body) [--dc-first-heading:0px] [&_blockquote]:max-w-full [&_pre]:max-w-full in-data-discord-container:text-[14px]/[19.25px] in-data-discord-container:[--dc-small:12px]';

export interface TextDisplayProps {
  /** The text, in Discord Markdown. */
  children: string;
  /** Allows emoji inside link labels, as in a message sent by a webhook. */
  webhook?: boolean;
  /** More classes for the text. */
  className?: string;
}

export function TextDisplay({ children, webhook, className }: TextDisplayProps) {
  return <Markdown type={webhook ? 'embed' : 'text-display'} className={cn(TEXT_CLASS, className)}>{children}</Markdown>;
}

export function TextDisplayUnsupported({ className }: {
  /** Classes for the box. */
  className?: string;
}) {
  return <div className={cn('dc-app-component rounded-[12px] border border-dc-status-warning p-4 text-[14px]/[18px] font-medium text-dc-text-subtle', className)}>Please update Discord to view this message</div>;
}
