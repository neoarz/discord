import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { cn } from '#utils';
import { AppTag } from '#components/app-tag';
import type { User } from '#components/avatar';
import { DisplayName } from '#components/display-name';
import { Icon } from '#components/icon';
import { Markdown } from '#components/markdown';
import { MESSAGE_ATTACHMENTS, messageDirection } from '#components/message';

export interface ThreadPreviewProps extends ComponentProps<'div'> {
  /** The name of the thread. It is cut off when it does not fit beside the count. */
  name: string;
  /** A number, or a text such as `50+`. With 0 the link says See Thread. From 100,000 it says `100k+`. */
  messageCount: number | string;
  /** The newest message, on the second line. Leave it out when it is old, and the line says there are no recent messages. */
  lastMessage?: ThreadPreviewMessage;
  /** When someone last wrote, such as `3d ago`. Only shown without a `lastMessage`. */
  time?: string;
}

export interface ThreadPreviewMessage {
  /** Who wrote it: a small picture, the name, and the app tag for an app. */
  readonly user: User;
  /** The ServerTag after the name. */
  readonly userTag?: ReactNode;
  /** Adds the arrow before a forwarded message. */
  readonly forwarded?: boolean;
  /** The text, in Discord Markdown, cut off after one line. Leave it out when the message has only an attachment. */
  readonly text?: string;
  /** The icon after the text. Without `text` it also chooses the words, such as `Click to see sticker`. A message with neither counts as an `image`. */
  readonly attachment?: keyof typeof MESSAGE_ATTACHMENTS;
  /** When it was sent, such as `2m ago`. */
  readonly time: string;
  /** Why the text is not shown. `hidden` says View in channel, for a thread you have to open first. */
  readonly state?: keyof typeof PLACEHOLDERS;
}

const PLACEHOLDERS = { blocked: 'Blocked message', ignored: 'Ignored message', hidden: 'View in channel' } as const;
const MOST_MESSAGES = 100_000;

export function ThreadPreview({ name, messageCount, lastMessage, time, className, onClick, onKeyDown, ...props }: ThreadPreviewProps) {
  const total = typeof messageCount === 'string' && /^\d+$/.test(messageCount) ? Number(messageCount) : messageCount;
  const isEmpty = total === 0;
  const count = typeof total === 'number' && total >= MOST_MESSAGES ? '100k+' : total;

  function openWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    event.stopPropagation();
    onKeyDown?.(event);
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    event.currentTarget.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, shiftKey: event.shiftKey }));
  }

  return (
    <div
      data-discord-thread=""
      role="button"
      tabIndex={0}
      aria-roledescription="Open Thread Button"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      onKeyDown={openWithKeyboard}
      className={cn('dc-focus-ring group/thread mt-2 box-content w-fit max-w-[min(100%,480px)] min-w-0 cursor-pointer rounded-[4px] border border-dc-border-subtle bg-dc-background-surface-high p-2 text-[14px]/[18px] font-(--dc-weight-body)', className)}
      {...props}
    >
      <div className="flex font-semibold">
        <span className="sr-only">Thread</span>
        <span className="mr-2 truncate text-dc-text-strong">{name}</span>
        <span aria-hidden={isEmpty} className="shrink-0 text-dc-text-link group-hover/thread:underline">{isEmpty ? 'See Thread' : `${count} ${count === 1 ? 'Message' : 'Messages'}`} ›</span>
      </div>
      <div aria-hidden className="mt-0.5 flex items-center overflow-hidden text-dc-text">
        {lastMessage ? <LastMessage {...lastMessage} /> : <span className="truncate">{isEmpty ? 'There are no messages in this thread yet.' : 'There are no recent messages in this thread.'}</span>}
        {!lastMessage && !isEmpty && time && <span className="ml-2 shrink-0 text-dc-text-muted">{time}</span>}
      </div>
    </div>
  );
}

function LastMessage({ user, userTag, forwarded, text, attachment, time, state }: ThreadPreviewMessage) {
  const media = state !== 'hidden' && (attachment || (!text && !state)) ? MESSAGE_ATTACHMENTS[attachment ?? 'image'] : undefined;
  return (
    <>
      <span className="flex h-[18px] min-w-0 items-center overflow-hidden">
        <img className="mr-2 size-4 shrink-0 rounded-full object-cover" src={user.avatar} alt="" />
        {user.app && <AppTag verified={user.app === 'verified'} className="top-0 mr-1 ml-0" />}
        <span className="mr-1 shrink-0 font-(--dc-weight-link) text-dc-text-strong opacity-64"><DisplayName roleColor={user.color} {...user.nameStyle}>{user.name}</DisplayName></span>
        {userTag && <span className="mr-1 -ml-0.5 flex shrink-0 opacity-64 [&_img]:size-3 [&_svg]:size-3">{userTag}</span>}
        {forwarded && state !== 'hidden' && <Icon name="arrow-angle-right-up" size={20} className="mr-1 shrink-0 text-dc-interactive-icon" />}
        {state || !text ? (
          <span className="truncate pr-0.5 italic">{state ? PLACEHOLDERS[state] : media?.placeholder}</span>
        ) : (
          <div inert className="min-w-0 overflow-hidden">
            <Markdown type="thread-preview" className={cn('overflow-hidden text-ellipsis whitespace-nowrap [&_code]:whitespace-pre [&_.dc-emoji]:align-text-top', messageDirection(text))}>{text}</Markdown>
          </div>
        )}
        {media?.icon && <Icon name={media.icon} size={20} className="ml-1 shrink-0" style={{ width: media.width }} />}
      </span>
      <span className="ml-2 shrink-0 text-dc-text-muted">{time}</span>
    </>
  );
}
