import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { ServerIcon } from '#components/server-icon';

const CHANNEL_ICONS = {
  text: 'text',
  'text-nsfw': 'text-warning',
  'voice-nsfw': 'voice-warning',
  'announcements-nsfw': 'announcements-warning',
  'forum-nsfw': 'forum-warning',
  'media-nsfw': 'image-warning',
  guide: 'sign-post',
  browse: 'channel-list-magnifying-glass',
  'linked-roles': 'link',
  voice: 'voice-normal',
  stage: 'stage',
  announcements: 'announcements',
  forum: 'forum',
  media: 'image',
  thread: 'thread',
  post: 'chat',
  locked: 'lock',
  message: 'chat',
  app: 'apps',
  'app-nsfw': 'apps-warning',
  'text-spoiler': 'text-spoiler',
  'voice-spoiler': 'voice-normal-spoiler',
  'announcements-spoiler': 'announcements-spoiler',
  'forum-spoiler': 'forum-spoiler',
  'app-spoiler': 'apps-spoiler',
} as const satisfies Record<string, IconName>;

export type MentionChannelType = keyof typeof CHANNEL_ICONS;
export const MENTION_CHANNEL_TYPES = Object.keys(CHANNEL_ICONS).filter(isChannelType);

function isChannelType(name: string): name is MentionChannelType {
  return Object.hasOwn(CHANNEL_ICONS, name);
}

export interface MentionProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** What it points to. It picks the sign or the icon before the name. */
  type?: 'user' | 'role' | 'channel' | 'command' | 'everyone' | 'game' | 'attachment';
  /** The name without the sign. A channel name of more than 32 characters is cut off. */
  name: string;
  /** Draws it as Discord does when it cannot find what was mentioned: not clickable, a channel in italic text, and a command as plain text. */
  unresolved?: boolean;
  /** The color of the text and, lighter, of the background, for a role. Any CSS color works. */
  color?: string;
  /** The icon before the name of a channel. It needs `type` to be `channel`. */
  channelType?: MentionChannelType;
  /** Draws a link to a message in the channel: an arrow and a chat icon after the name. */
  message?: boolean;
  /** The server of a channel that is in another one. It stands before the channel, with an arrow between them. */
  server?: {
    /** The name of the server. */
    readonly name: string;
    /** The URL of its icon. Without one, the initials of the server are drawn. */
    readonly iconUrl?: string;
  };
  /** The URL of the icon of a game. Without one, a general icon is drawn. */
  gameIcon?: string;
}

const SIGNS = { user: '@', role: '@', everyone: '@', command: '/' } as const;

export function Mention({ type = 'user', name, unresolved, color, channelType = 'text', message, server, gameIcon, className, style, ...props }: MentionProps) {
  if (unresolved && type === 'command') return <span>/{name}</span>;
  const icon = type === 'channel' ? CHANNEL_ICONS[channelType] : type === 'game' ? 'unknown-game' : type === 'attachment' ? 'attachment' : undefined;
  const isClickable = !unresolved && type !== 'everyone';
  const mentionStyle: CSSProperties & { '--dc-role'?: string } = { '--dc-role': color, ...style };
  const prefix = type === 'channel' || type === 'game' || type === 'attachment' || name.startsWith('<@') ? '' : SIGNS[type];
  const label = type === 'channel' && name.length > 32 ? Array.from(name).slice(0, 31).join('').replace(/[\s.]+$/, '') + '…' : name;
  return (
    <span
      role={isClickable ? 'link' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      className={cn(
        'rounded-[3px] px-0.5 font-medium [unicode-bidi:plaintext]',
        isClickable && 'dc-focus-ring cursor-pointer transition-colors duration-50 ease-out in-data-discord-mentioned:hover:underline',
        color ? 'bg-(--dc-role)/10 text-(--dc-role) hover:bg-(--dc-role)/30' : 'bg-dc-mention-background text-dc-mention-foreground',
        isClickable && !color && 'hover:bg-dc-background-brand hover:text-white',
        className,
      )}
      style={mentionStyle}
      {...props}
    >
      {server && <><ServerIcon name={server.name} src={server.iconUrl} size={16} className="mr-[3px] mb-[0.2rem] inline-block rounded-[4px] align-middle" />{server.name}<MentionArrow /></>}
      {type === 'game' && gameIcon ? <img src={gameIcon} alt="" className="mr-1 mb-[0.2rem] inline size-[1em] rounded-[3px] align-middle" /> : icon && <span className="whitespace-nowrap"><Icon name={icon} size="1em" className={cn('mb-[0.2rem] inline align-middle', type === 'attachment' ? 'mr-[0.1rem]' : 'mr-1')} />{'\u2060'}</span>}
      {type === 'channel' && unresolved ? <em>{label}</em> : prefix + label}
      {message && <><MentionArrow /><Icon name="chat" size="1em" className="mb-[0.2rem] inline align-middle" /></>}
    </span>
  );
}

function MentionArrow() {
  return <Icon name="chevron-small-right" size=".5em" className="mr-0.5 mb-px ml-1 inline align-middle" />;
}
