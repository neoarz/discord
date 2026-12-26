import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type User } from '#components/avatar';
import { Badge } from '#components/badge';
import { DisplayName } from '#components/display-name';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface ChannelListVoiceUserProps {
  /** The picture and name of the person. */
  user: User;
  /** Draws a green ring around the picture and makes the name bright. */
  speaking?: boolean;
  /** Draws a crossed out microphone. */
  muted?: boolean;
  /** Draws crossed out headphones, and the microphone too. */
  deafened?: boolean;
  /** Muted by a moderator, which turns the microphone red. */
  serverMuted?: boolean;
  /** Deafened by a moderator, which turns the headphones red. */
  serverDeafened?: boolean;
  /** Muted by you, with the sign for that. */
  localMuted?: boolean;
  /** You do not hear their sounds. Draws a soundboard with a deny sign. */
  soundboardMuted?: boolean;
  /** They play a sound from the soundboard. The ring is blurple in place of green. */
  playingSound?: boolean;
  /** Draws a dot left of the picture, for a priority speaker. It is green while they speak. */
  priority?: boolean;
  /** Writes "(Guest)" in green after the name. */
  guest?: boolean;
  /** Draws a warning, for someone who may have trouble connecting. */
  unstable?: boolean;
  /** The device they joined from. `quest` is a VR headset. */
  platform?: keyof typeof PLATFORM_ICONS;
  /** Draws an eye, for someone whose stream you watch. */
  watching?: boolean;
  /** The game they play, as a small picture at the right. It is hidden while `ringing`. */
  game?: {
    /** The name, for the tooltip. */
    name: string;
    /** The URL of a small square picture. */
    iconUrl: string;
  };
  /** The app they use in the channel, as an icon with this name in its tooltip. */
  activity?: string;
  /** Draws a camera, for someone who has it on. */
  video?: boolean;
  /** Draws the Live badge, for someone who shares their screen. */
  live?: boolean;
  /** Its height: 32 or 38 pixels. `lg` also has a larger picture. */
  size?: 'sm' | 'lg';
  /** Keeps the background of the row on. */
  selected?: boolean;
  /** Fades the row, for someone who is still joining. */
  connecting?: boolean;
  /** Makes the picture and name pulse, for someone who is being called. */
  ringing?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by a click on the person. */
  onClick?: () => void;
  /** Called by the red phone, shown while you point at someone who is `ringing`. */
  onStopRinging?: () => void;
  /** Goes right after the name, such as a ServerTag. */
  children?: ReactNode;
}

const PLATFORM_ICONS = { xbox: 'xbox-neutral', playstation: 'playstation-neutral', quest: 'vr-headset' } as const satisfies Record<string, IconName>;

const CRITICAL_CLASS = 'text-dc-icon-feedback-critical';
const RING_CLASS = 'after:absolute after:inset-0 after:rounded-full';
const RINGING_CLASS = 'animate-[dc-ringing-user_2.5s_ease-out_infinite] opacity-30';
const SELECTED_CLASS = 'bg-dc-interactive-background-selected text-dc-interactive-text-active in-dc-hover:bg-dc-interactive-background-selected in-dc-hover:text-dc-interactive-text-active dc-hover:bg-dc-interactive-background-selected dc-hover:text-dc-interactive-text-active active:bg-dc-interactive-background-selected';

export function ChannelListVoiceUser({ user, speaking, playingSound, priority, guest, size = 'sm', selected, connecting, ringing, game, hovered, onClick, onStopRinging, children, ...signs }: ChannelListVoiceUserProps) {
  return (
    <div data-discord-voice-user className="relative mr-2 ml-9 [&:not(:has(+[data-discord-voice-user]))]:mb-2" data-discord-hovered={hovered || undefined}>
      <button
        type="button"
        className={cn(
          'dc-focus-ring group/user flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2 text-[14px]/[18px] font-medium text-dc-channels in-dc-hover:bg-dc-interactive-background-hover in-dc-hover:text-dc-interactive-text-hover dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active',
          size === 'lg' ? 'h-[38px]' : 'h-8',
          speaking && 'text-dc-interactive-text-active',
          selected && SELECTED_CLASS,
          connecting && 'opacity-60',
        )}
        onClick={onClick}
      >
        {priority && <Tooltip label="Priority Speaker"><span className={cn('absolute top-1/2 -left-4 size-1.5 -translate-y-1/2 rounded-full bg-dc-text-muted', speaking && 'bg-dc-green-360')} /></Tooltip>}
        <Avatar src={user.avatar} size={size === 'lg' ? 30 : 24} className={cn('rounded-full', ringing && RINGING_CLASS, (speaking || playingSound) && RING_CLASS, playingSound ? 'after:shadow-[inset_0_0_0_2px_var(--dc-brand-500),inset_0_0_0_3px_var(--dc-background-base-lower)]' : speaking && 'after:shadow-[inset_0_0_0_2px_var(--dc-status-speaking),inset_0_0_0_3px_var(--dc-background-base-lower)]')} />
        <span className="flex min-w-0 flex-1 items-center overflow-hidden">
          <DisplayName {...user.nameStyle} effect={undefined} className={cn('max-w-full shrink-0 truncate text-inherit', ringing && RINGING_CLASS)}>{user.name}</DisplayName>
          {guest && <span className="shrink-0 whitespace-pre text-dc-text-feedback-positive"> (Guest)</span>}
          {children && <span className="flex min-w-0 overflow-hidden mask-r-from-[calc(100%-8px)] pr-2 pl-1">{children}</span>}
        </span>
        <ChannelListVoiceUserSigns {...signs} />
        {game && !ringing && <Tooltip label={`Playing ${game.name}`}><img src={game.iconUrl} alt="" className="size-4 shrink-0 rounded-[4px]" /></Tooltip>}
        {ringing && onStopRinging && <span aria-hidden className="hidden w-4 shrink-0 in-dc-hover:block" />}
      </button>
      {ringing && onStopRinging && (
        <Tooltip label="Stop Ringing">
          <button type="button" aria-label="Stop Ringing" className="dc-focus-ring absolute top-1/2 right-2 hidden -translate-y-1/2 cursor-pointer rounded-[4px] text-dc-icon-feedback-critical focus-visible:block in-dc-hover:block" onClick={onStopRinging}>
            <Icon name="phone-hang-up" size={16} />
          </button>
        </Tooltip>
      )}
    </div>
  );
}

type ChannelListVoiceUserSignsProps = Pick<ChannelListVoiceUserProps, 'muted' | 'deafened' | 'serverMuted' | 'serverDeafened' | 'localMuted' | 'soundboardMuted' | 'unstable' | 'platform' | 'watching' | 'activity' | 'video' | 'live'>;

interface Sign {
  readonly icon: IconName;
  readonly label?: string;
  readonly shown?: boolean;
  readonly className?: string;
}

function ChannelListVoiceUserSigns({ muted, deafened, serverMuted, serverDeafened, localMuted, soundboardMuted, unstable, platform, watching, activity, video, live }: ChannelListVoiceUserSignsProps) {
  const isMuted = muted || serverMuted || localMuted || deafened || serverDeafened;
  const muteLabel = (localMuted && 'Muted by you') || (serverMuted && 'Server Muted') || 'Muted';
  const signs: readonly Sign[] = [
    { icon: 'soundboard-deny', label: 'Soundboard muted by you', shown: soundboardMuted },
    { icon: localMuted || serverMuted ? 'microphone-deny' : 'microphone-slash', label: muteLabel, shown: isMuted, className: cn(serverMuted && CRITICAL_CLASS) },
    { icon: serverDeafened ? 'headphones-deny' : 'headphones-slash', label: serverDeafened ? 'Server Deafened' : 'Deafened', shown: deafened || serverDeafened, className: cn(serverDeafened && CRITICAL_CLASS) },
    { icon: 'video', label: 'Video', shown: video },
    { icon: 'circle-error', label: 'User may be having trouble connecting to the call.', shown: unstable, className: 'text-dc-yellow-300 dc-light:text-dc-yellow-400' },
    { icon: 'apps', label: activity, shown: activity !== undefined },
    ...(platform ? [{ icon: PLATFORM_ICONS[platform], shown: true }] : []),
    { icon: 'eye', label: 'Watching Stream', shown: watching },
  ];
  const shown = signs.filter((sign) => sign.shown);
  if (shown.length === 0 && !live) return null;
  return (
    <span className="flex shrink-0 items-center gap-1">
      {shown.map(({ icon, label, className }) => {
        const sign = <Icon key={icon} name={icon} size={16} className={cn('text-dc-channels', className)} />;
        return label ? <Tooltip key={icon} label={label}>{sign}</Tooltip> : sign;
      })}
      {live && <Badge variant="notification">Live</Badge>}
    </span>
  );
}

export interface ChannelListAudienceProps {
  /** How many people listen to the stage. */
  count: number;
}

export function ChannelListAudience({ count }: ChannelListAudienceProps) {
  return (
    <div data-discord-voice-user className="mt-1 mr-2 mb-2 ml-9 flex h-6 items-center gap-2 pl-2 text-[14px]/[18px] font-medium text-dc-text-muted">
      <span className="flex size-6 items-center justify-center rounded-full bg-dc-background-base-lowest"><Icon name="headphones" size={16} className="text-dc-interactive-text" /></span>
      {count} in audience
    </div>
  );
}

export interface ChannelListUserLimitProps {
  /** The people in the channel, with a zero before a single digit. */
  count: number;
  /** How many people fit, on the darker half of the box. */
  limit: number;
  /** Draws a camera before the numbers, when the limit comes from video. */
  video?: boolean;
}

const LONG_NUMBER = 100;

export function ChannelListUserLimit({ count, limit, video }: ChannelListUserLimitProps) {
  const text = (value: number) => `${value}`.padStart(2, '0');
  return (
    <span className="grid h-5 shrink-0 grid-cols-[1fr_auto] overflow-hidden rounded-[12px] border border-dc-border-normal bg-dc-background-base-low text-[12px]/[16px] font-medium text-dc-text-subtle tabular-nums">
      <span className={cn('flex items-center px-1', video ? (count >= LONG_NUMBER ? 'w-14' : 'w-12') : count >= LONG_NUMBER ? 'w-auto' : 'w-7')}>{video && <Icon name="video" size={16} className="mr-1 shrink-0" />}{text(count)}</span>
      <span className={cn('relative flex items-center bg-dc-background-mod-strong pr-1 pl-0.5 before:absolute before:top-0 before:-left-1.5 before:h-5 before:w-1.5 before:bg-dc-background-mod-strong before:[clip-path:polygon(100%_0,100%_100%,0_100%)]', limit >= LONG_NUMBER ? 'w-auto' : 'w-5')}>{text(limit)}</span>
    </span>
  );
}
