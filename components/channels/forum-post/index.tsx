import { useLayoutEffect, useRef, useState, type ComponentProps, type MouseEvent } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Badge } from '#components/badge';
import type { ForumTagData } from '#components/forum-tag';
import { Markdown } from '#components/markdown';
import type { Reaction } from '#components/reactions';
import { ForumPostGallery } from './forum-post-gallery';
import { ForumPostCover, ForumPostMessageCount, ForumPostReaction, ForumPostTags, ForumPostTyping } from './forum-post-parts';

export { ForumPostTags, type ForumPostTagsProps } from './forum-post-parts';

export interface ForumPostProps extends Omit<ComponentProps<'article'>, 'title' | 'content' | 'children'> {
  /** The large line. It is cut off after two lines in the list, and after one in a gallery. */
  title: string;
  /** Who wrote the post. Only the name is shown. */
  user: User;
  /** The first message, in Discord Markdown. The list shows one line of it. A gallery shows it only when there is no picture. */
  content?: string;
  /** When it was posted, as you want it written, such as `4h ago`. */
  time: string;
  /** Replaces the first message with a line that says why it is not shown. */
  state?: 'blocked' | 'ignored' | 'deleted';
  /** The number beside the chat icon, or a text such as `50+` when Discord stops counting. */
  messageCount: number | string;
  /** Makes the title and text brighter. */
  unread?: boolean;
  /** The new messages, in blue after `messageCount`. A number from 25 on becomes `25+`. A text such as `1+` stays as it is. */
  unreadCount?: number | string;
  /** Draws the New badge, for a post you have not opened. */
  new?: boolean;
  /** Draws a round pin before the tags. */
  pinned?: boolean;
  /** The first three are drawn. The others are in the tooltip of a `+2` at the end. */
  tags?: readonly ForumTagData[];
  /** Names of the tags the forum is filtered by. They get a darker background. */
  filteredTags?: readonly string[];
  /** URLs of pictures. The list shows the first one, and a gallery up to four with the number of the others. */
  images?: readonly string[];
  /** Draws a play or GIF sign on the pictures of a gallery. `image` draws none. */
  mediaType?: 'image' | 'video' | 'gif';
  /** Blurs the pictures and draws an eye over them. */
  spoiler?: boolean;
  /** Blurs the pictures and draws a warning sign over them, for something Discord finds sensitive. `age` hides the picture of the list behind a gray box, for someone who has not confirmed their age. */
  sensitive?: boolean | 'age';
  /** The emoji used most. Without a `count` it is the one the forum suggests. */
  reaction?: Reaction;
  /** People who are typing, with moving dots. In the list they take the place of `time`. */
  typingUsers?: readonly User[];
  /** A wide row, or a card for a grid. */
  layout?: 'list' | 'gallery';
  /** The shape of the pictures in a gallery: 3:2 for `forum`, 16:9 for `media`. */
  type?: 'forum' | 'media';
  /** Draws the post as open beside the list. */
  selected?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by a click anywhere on the post, except on its reaction. */
  onOpen?: () => void;
}

const NOTICES = { blocked: 'Post contains a blocked message', ignored: 'Post contains an ignored message' } as const;

export function ForumPost({ layout = 'list', selected, hovered, onOpen, className, onClick, title, user, content, time, state, messageCount, unread, unreadCount, new: isNew, pinned, tags = [], filteredTags, images = [], mediaType, spoiler, sensitive, reaction, typingUsers = [], type, ...props }: ForumPostProps) {
  function open(event: MouseEvent<HTMLElement>) {
    onClick?.(event);
    if (event.target instanceof Element && !event.target.closest('button:not([data-discord-open])')) onOpen?.();
  }
  const isGallery = layout === 'gallery';
  return (
    <article
      data-discord-hovered={hovered || undefined}
      className={cn(
        'relative flex w-full cursor-pointer items-start overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-[14px]/[18px] text-dc-text transition-[box-shadow,background-color,border-color] duration-200 ease-out has-[[data-discord-open]:focus-visible]:outline-2 has-[[data-discord-open]:focus-visible]:outline-dc-border-focus',
        !(isGallery && selected) && 'active:bg-dc-interactive-background-active active:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]',
        isGallery ? 'flex-col' : 'px-2.5 py-3 dc-hover:border-dc-border-strong dc-hover:bg-dc-background-surface-high dc-hover:shadow-dc-low',
        isGallery && !selected && 'dc-hover:border-dc-interactive-background-hover dc-hover:bg-dc-interactive-background-hover dc-hover:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]',
        selected && (isGallery ? 'border-dc-interactive-background-selected bg-dc-interactive-background-selected' : 'border-dc-border-strong bg-dc-background-surface-higher shadow-dc-low'),
        className,
      )}
      onClick={open}
      {...props}
    >
      <button type="button" data-discord-open="" aria-label={`Post ${title}, ${messageCount} ${messageCount === 1 ? 'message' : 'messages'}`} className="absolute size-0 outline-none" />
      {isGallery ? (
        <ForumPostGallery {...{ title, user, content, time, state, messageCount, unread, unreadCount, isNew, pinned, tags, filteredTags, images, mediaType, spoiler, sensitive, reaction, typingUsers, type, selected }} />
      ) : (
        <>
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-col items-start pb-2">
              <ForumPostTags tags={tags} pinned={pinned} filteredTags={filteredTags} />
              <ForumPostTitle key={title} title={title} new={isNew} unread={unread} />
              <div className={cn('flex max-h-[18px] w-full min-w-0 overflow-hidden text-dc-text-muted', unread && 'text-dc-text')}>
                {state !== 'blocked' && (
                  <span className="shrink-0 font-semibold text-dc-text">
                    <span className={unread ? 'text-dc-text-strong' : 'text-dc-text-muted'}>{user.name}</span>
                    {(content || state) && ':'}
                  </span>
                )}
                <div inert className={cn('ml-1 truncate font-medium', state && state !== 'deleted' && 'ml-0 text-dc-text-muted italic')}>
                  {state === 'deleted' ? 'Original message was deleted' : state ? NOTICES[state] : content && <Markdown type="reply" className="truncate [&_.dc-emoji]:h-[18px]">{content}</Markdown>}
                </div>
              </div>
            </div>
            <div className="flex h-5 items-center gap-2">
              {reaction && <ForumPostReaction reaction={reaction} />}
              <ForumPostMessageCount count={messageCount} unreadCount={unreadCount} iconSize={14} />
              <span className="text-[16px] text-dc-border-subtle">•</span>
              {typingUsers.length > 0 ? <ForumPostTyping users={typingUsers} selected={selected} /> : <span>{time}</span>}
            </div>
          </div>
          {images[0] && state !== 'blocked' && (
            <div className="relative ml-3 size-18 shrink-0 overflow-hidden rounded-[8px]">
              {sensitive === 'age' ? <span role="img" aria-label="Obscured content" className="block size-full bg-dc-background-mod-strong" /> : <img className={cn('size-full object-cover', (spoiler || sensitive) && 'blur-[20px]')} src={images[0]} alt="" />}
              <ForumPostCover spoiler={spoiler} sensitive={sensitive} />
            </div>
          )}
        </>
      )}
    </article>
  );
}

/** Two lines of 24 pixels, with room for a badge that stands a little lower. */
const TWO_LINES_HEIGHT = 60;

/** The badge follows the last word. When two lines are too few for both, it moves to the right. */
function ForumPostTitle({ title, new: isNew, unread }: Pick<ForumPostProps, 'title' | 'new' | 'unread'>) {
  const text = useRef<HTMLSpanElement>(null);
  const [isTooLong, setIsTooLong] = useState(false);
  useLayoutEffect(() => {
    if (isNew && text.current) setIsTooLong(text.current.scrollHeight > TWO_LINES_HEIGHT);
  }, [isNew]);
  return (
    <h3 className={cn('mr-2 mb-1.5 flex items-start self-stretch text-[20px]/[24px] font-semibold text-dc-text-muted', unread && 'text-dc-text-strong')}>
      <span ref={text} className="line-clamp-2 min-w-0 wrap-break-word">
        {title}
        {isNew && !isTooLong && <span className="pl-2"><Badge variant="primary" className="-top-0.5 align-middle">New</Badge></span>}
      </span>
      {isNew && isTooLong && <Badge variant="primary" className="top-0.5 mt-1 shrink-0 self-start">New</Badge>}
    </h3>
  );
}
