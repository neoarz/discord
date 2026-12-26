import { cn } from '#utils';
import { Icon, type IconName, type IconProps } from '#components/icon';

const ICONS = {
  text: { basic: 'text', private: 'text-lock', spoiler: 'text-spoiler', ageRestricted: 'text-warning' },
  voice: { basic: 'voice-normal', private: 'voice-lock', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
  'voice-video': { basic: 'video', private: 'video-lock', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
  'screen-share': { basic: 'screen-arrow', spoiler: 'voice-normal-spoiler', ageRestricted: 'voice-warning' },
  announcements: { basic: 'announcements', private: 'announcements-lock', spoiler: 'announcements-spoiler', ageRestricted: 'announcements-warning' },
  stage: { basic: 'stage', private: 'stage-lock' },
  forum: { basic: 'forum', private: 'forum-lock', spoiler: 'forum-spoiler', ageRestricted: 'forum-warning' },
  media: { basic: 'image', private: 'image-lock', spoiler: 'forum-spoiler', ageRestricted: 'image-warning' },
  'game-invites': { basic: 'experimental-lfg', private: 'experimental-lfg-lock', spoiler: 'forum-spoiler', ageRestricted: 'forum-warning' },
  app: { basic: 'apps', private: 'apps-lock', spoiler: 'apps-spoiler', ageRestricted: 'apps-warning' },
  thread: { basic: 'thread', private: 'thread-lock', ageRestricted: 'thread-warning' },
  'media-thread': { basic: 'clips' },
  post: { basic: 'chat', ageRestricted: 'thread-warning' },
  rules: { basic: 'book-check' },
  reports: { basic: 'flag' },
  linked: { basic: 'text-controller' },
  store: { basic: 'tag' },
  directory: { basic: 'hub' },
  category: { basic: 'folder' },
  guide: { basic: 'sign-post' },
  browse: { basic: 'channel-list-magnifying-glass' },
  'direct-message': { basic: 'at' },
} as const satisfies Record<string, { basic: IconName; private?: IconName; spoiler?: IconName; ageRestricted?: IconName }>;

export type ChannelType = keyof typeof ICONS;
const JOINABLE: ReadonlySet<ChannelType> = new Set(['voice', 'voice-video', 'stage']);
export const CHANNEL_TYPES = Object.keys(ICONS).filter(isChannelType);

function isChannelType(name: string): name is ChannelType {
  return Object.hasOwn(ICONS, name);
}

export interface ChannelIconProps extends Omit<IconProps, 'name'> {
  /** The kind of channel, which decides the drawing. */
  type?: ChannelType;
  /** Adds a small lock, for a channel that not everyone can open. */
  private?: boolean;
  /** Shows the drawing for a spoiler channel. It goes before `private` and `locked`. */
  spoiler?: boolean;
  /** Adds a small warning sign. It goes before all other states, except in a private thread. */
  ageRestricted?: boolean;
  /** Shows only a lock, for a channel you cannot join. Works with `voice`, `voice-video` and `stage`. */
  locked?: boolean;
}

export function ChannelIcon({ type = 'text', private: isPrivate, spoiler, ageRestricted, locked, size = 20, className, ...props }: ChannelIconProps) {
  const icons: { basic: IconName; private?: IconName; spoiler?: IconName; ageRestricted?: IconName } = ICONS[type];
  const isPrivateThread = type === 'thread' && isPrivate;
  const name = (!isPrivateThread && ageRestricted && icons.ageRestricted) || (spoiler && icons.spoiler) || (locked && JOINABLE.has(type) && 'lock') || (isPrivate && icons.private) || icons.basic;
  return <Icon name={name} size={size} className={cn('shrink-0 text-dc-channel-icon', className)} {...props} />;
}
