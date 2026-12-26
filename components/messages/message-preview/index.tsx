import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Markdown } from '#components/markdown';

export interface MessagePreviewProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Who wrote it. It stands before the text with a colon. */
  userName?: string;
  /** The text, in Discord Markdown. Line breaks become spaces, and the end is cut off when it does not fit. */
  content: string;
  /** A 12 pixel icon for a call or an attachment. */
  icon?: IconName;
  /** The side of the text the icon is on. */
  iconPosition?: 'start' | 'end';
  /** Makes the text and icon green, for a call you can join. */
  variant?: 'positive';
}

export function MessagePreview({ userName, content, icon, iconPosition = 'end', variant, className, ...props }: MessagePreviewProps) {
  const iconElement = icon && <Icon name={icon} size={12} className="shrink-0" />;
  return (
    <div className={cn('flex min-w-0 items-center gap-1 overflow-hidden font-dc text-[12px]/[16px] text-dc-text-muted', variant === 'positive' && 'text-dc-text-feedback-positive', className)} {...props}>
      {iconPosition === 'start' && iconElement}
      <div className="min-w-0 truncate">
        {userName && `${userName}: `}
        <Markdown type="preview" className="inline text-[length:inherit]/[inherit] whitespace-nowrap text-inherit [&_.dc-emoji]:size-[1.25em]">{content}</Markdown>
      </div>
      {iconPosition === 'end' && iconElement}
    </div>
  );
}
