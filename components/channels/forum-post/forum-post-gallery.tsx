import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Icon } from '#components/icon';
import { Markdown } from '#components/markdown';
import type { ForumPostProps } from '#components/forum-post';
import { ForumPostCover, ForumPostMessageCount, ForumPostReaction, ForumPostTags, ForumPostTyping } from './forum-post-parts';

const SHOWN_IMAGES = 4;
// Discord rounds up the body height after subtracting the card border and side margins.
const BODY_HEIGHT = {
  forum: 'h-[round(up,calc((100cqw_-_24px)*2/3),1px)]',
  media: 'h-[round(up,calc((100cqw_-_24px)*9/16),1px)]',
} as const;
const LAYOUTS = ['', '', 'grid-cols-2', 'grid-cols-2 grid-rows-2 *:first:row-span-2', 'grid-flow-col grid-cols-2 grid-rows-2'] as const;
const NOTICES = { blocked: 'Post contains a blocked message', ignored: 'Post contains an ignored message' } as const;

export function ForumPostGallery({ title, user, content, time, state, messageCount, unread, unreadCount, isNew, pinned, tags = [], images = [], type = 'forum', mediaType = 'image', spoiler, sensitive, reaction, typingUsers = [], selected }: Omit<ForumPostProps, 'new'> & { isNew: boolean | undefined }) {
  const hasImages = images.length > 0 && state !== 'blocked' && state !== 'ignored';
  const hasTags = tags.length > 0 || pinned;
  return (
    <>
      <span className="mx-3 mt-6 mb-2.5 block self-stretch">
        <span className="flex justify-between">
          <span className="flex min-w-0 gap-2">
            <span className="truncate text-[14px]/[18px] font-semibold text-dc-text-muted">{user.name}</span>
            <span className="shrink-0 pt-px text-[12px]/[18px]">Posted {time}</span>
          </span>
          {isNew && <Badge variant="primary" className="self-start">New</Badge>}
        </span>
        <strong className={cn('mt-1 block truncate text-[16px]/[20px] font-semibold text-dc-text-muted', unread && 'text-dc-text-strong')}>{title}</strong>
      </span>
      {hasImages ? (
        <div className="relative w-full pr-2.5 pl-3">
          <div className="relative overflow-hidden rounded-[8px] border border-transparent">
            <div className={cn('grid grid-cols-1 gap-1', BODY_HEIGHT[type], LAYOUTS[Math.min(images.length, SHOWN_IMAGES)])}>
              {images.slice(0, SHOWN_IMAGES).map((image, index) => (
                <span key={`${index}:${image}`} className="relative min-h-0 min-w-0 overflow-hidden rounded-[2px]">
                  <img className={cn('size-full object-cover', (spoiler || sensitive) && 'blur-[20px]')} src={image} alt="" />
                  <ForumPostCover spoiler={spoiler} sensitive={sensitive} />
                </span>
              ))}
            </div>
            {mediaType !== 'image' && <Icon name={mediaType === 'gif' ? 'gif' : 'play'} size={mediaType === 'gif' ? 29 : 22} className="absolute top-1.5 left-1.5 rounded-[4px] bg-dc-background-surface-high text-dc-text-strong shadow-dc-low" />}
            {images.length > SHOWN_IMAGES && (
              <span className="absolute right-1.5 bottom-1.5 flex h-6 items-center gap-1 rounded-[4px] bg-dc-background-surface-high px-1 text-[12px]/[16px] font-medium shadow-dc-low">
                <Icon name="image" size={16} />+{images.length - SHOWN_IMAGES}
              </span>
            )}
          </div>
          <ForumPostTags tags={tags} pinned={pinned} raised className="absolute -bottom-0.5 left-[18px]" />
        </div>
      ) : (
        <div className="w-full px-3">
          <div className={cn('relative overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-base-low px-3 pt-3', BODY_HEIGHT[type])}>
            <div inert className={cn('h-full overflow-hidden text-[16px]/[22px] font-(--dc-weight-body) text-dc-text-muted', unread && 'text-dc-text-strong')}>
              {state === 'blocked' || state === 'ignored' ? <span className="block text-[14px]/[18px] font-medium text-dc-text-muted italic">{NOTICES[state]}</span>
                : state === 'deleted' || !content ? <span className={cn('block text-[14px]/[18px]', unread && 'text-dc-text')}>Original message was deleted</span>
                : <Markdown>{content}</Markdown>}
            </div>
            <div className={cn('absolute inset-x-0 bottom-0 flex h-[10%] items-end bg-dc-background-base-low mask-[linear-gradient(to_top,#000_20%,transparent)] px-3', hasTags && 'h-1/2')}>
              <ForumPostTags tags={tags} pinned={pinned} raised />
            </div>
          </div>
        </div>
      )}
      <span className={cn('flex w-full justify-between p-3', hasImages ? 'pb-[3px]' : 'pb-[5px]')}>
        <span className="flex h-6 min-w-0 gap-2">
          <span className="pt-px"><ForumPostMessageCount count={messageCount} unreadCount={unreadCount} iconSize={16} muted={!unreadCount} /></span>
          {typingUsers.length > 0 && <><span className="text-[16px]/[24px] text-dc-border-subtle">•</span><ForumPostTyping users={typingUsers} selected={selected} className="mr-2 -ml-1" /></>}
        </span>
        <span className="flex h-6 items-start">
          {reaction && <ForumPostReaction reaction={reaction} className="mb-0 py-0 [&_button[aria-pressed]]:mb-0 [&_button[aria-pressed]]:py-px [&_button[aria-pressed]>span]:text-[14px]" />}
        </span>
      </span>
    </>
  );
}
