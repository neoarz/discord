import { cn } from '#utils';
import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { ForumTag, ForumTagOverflow, type ForumTagData } from '#components/forum-tag';
import { Icon } from '#components/icon';
import { Reactions, type Reaction } from '#components/reactions';
import { Tooltip } from '#components/tooltip';
import { TypingIndicatorText } from '#components/typing-indicator';

const SHOWN_TAGS = 3;
const MAX_UNREAD = 25;
const MAX_TYPING = 5;
const TYPING_DOTS = ['-1.2s', '-1.05s', '-0.9s'] as const;

export interface ForumPostTagsProps {
  /** The first three are drawn. The others are in the tooltip of a `+2` at the end. */
  tags: readonly ForumTagData[];
  /** Draws a round pin before the tags. */
  pinned?: boolean;
  /** Names of the tags the forum is filtered by. They get a darker background. */
  filteredTags?: readonly string[];
  /** Gives the tags a solid background and a shadow, for a place on top of a picture. */
  raised?: boolean;
  /** Classes for the row around the tags. */
  className?: string;
}

export function ForumPostTags({ tags, pinned, filteredTags = [], raised, className }: ForumPostTagsProps) {
  const hiddenTags = tags.slice(SHOWN_TAGS);
  if (tags.length === 0 && !pinned) return null;
  return (
    <div className={cn('mb-2 inline-flex h-6 items-center gap-2', className)}>
      {pinned && (
        <Tooltip label="Pinned">
          <span className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-dc-brand-500 text-white"><Icon name="pin" size={16} /></span>
        </Tooltip>
      )}
      {tags.slice(0, SHOWN_TAGS).map((tag) => (
        <ForumTag key={tag.name} {...tag} size="sm" className={cn(raised && 'bg-dc-background-surface-high shadow-dc-low', filteredTags.includes(tag.name) && 'bg-dc-background-base-lowest')} />
      ))}
      {hiddenTags.length > 0 && <ForumTagOverflow tags={hiddenTags} />}
    </div>
  );
}

export interface ForumPostMessageCountProps {
  /** A number, or a text such as `50+` when Discord stops counting. */
  count: number | string;
  /** The new messages, in blue after the count. A number from 25 on becomes `25+`. */
  unreadCount?: number | string;
  /** Width of the chat icon in pixels. */
  iconSize: number;
  /** Dims the icon and the number, when nothing is new. */
  muted?: boolean;
}

export function ForumPostMessageCount({ count, unreadCount, iconSize, muted }: ForumPostMessageCountProps) {
  const unreadLabel = typeof unreadCount === 'number' && unreadCount >= MAX_UNREAD ? `${MAX_UNREAD}+` : unreadCount;
  return (
    <span className="flex h-[18px] items-center pt-px text-[14px]/[18px]">
      <Icon name="chat" size={iconSize} className={cn('mt-px mr-1 shrink-0 text-dc-text', muted && 'text-dc-icon-muted')} />
      <span className={cn('font-medium text-dc-text', muted && 'text-dc-interactive-text')}>{count}</span>
      {!!unreadLabel && <span className="ml-1 font-semibold whitespace-nowrap text-dc-text-brand">({unreadLabel} New)</span>}
    </span>
  );
}

export function ForumPostTyping({ users, selected, className }: { users: readonly User[]; selected?: boolean; className?: string }) {
  return (
    <span className="flex min-w-0 items-center">
      <AvatarPile users={users.length > MAX_TYPING ? users.slice(0, MAX_TYPING - 1) : users} size={16} max={MAX_TYPING} />
      <span className={cn('ml-1 box-content flex h-4 w-6 shrink-0 items-center justify-center gap-px rounded-[12px] border-3 border-dc-background-base-low bg-dc-background-base-lowest text-dc-text in-[article:active]:border-dc-interactive-background-active', selected && 'border-dc-interactive-background-selected', className)}>
        {TYPING_DOTS.map((animationDelay) => <span key={animationDelay} className="size-1 animate-dc-typing rounded-full bg-current" style={{ animationDelay }} />)}
      </span>
      <span className="ml-1 truncate text-[12px]/[16px] font-medium text-dc-text-subtle"><TypingIndicatorText userNames={users.map(({ name }) => name)} /></span>
    </span>
  );
}

export function ForumPostReaction({ reaction }: { reaction: Reaction }) {
  return <span className="shrink-0"><Reactions reactions={[reaction]} showAddButton={false} /></span>;
}

export function ForumPostCover({ spoiler, sensitive }: { spoiler?: boolean; sensitive?: boolean | 'age' }) {
  if (!spoiler && !sensitive) return null;
  return <Icon name={sensitive ? 'image-warning' : 'eye'} size={24} className={cn('absolute top-1/2 left-1/2 -translate-1/2 text-dc-opacity-black-60', sensitive && 'text-white')} />;
}
