import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type Status, type User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { Spinner } from '#components/spinner';
import streamStartedImage from '#assets/stream-started.svg';
import unknownGameImage from '#assets/unknown-game.svg';

export interface ActivityCardProps {
  /** Whose picture is at the left. Their name is the first line, unless you set `title`. */
  user: User;
  /** The dot on the picture. */
  status?: Status;
  /** Takes the place of the name when more than one person takes part, such as "neo and sam". */
  title?: string;
  /** The line under the name, such as "Minecraft – 2h", with the dash that Discord writes. */
  subtext?: string;
  /** The URL of a small picture of the game at the right. */
  image?: string;
  /** Draws a controller in place of `image`, for someone who plays more than one game. */
  multiple?: boolean;
  /** Called when the picture of the person is clicked. */
  onAvatarClick?: () => void;
  /** The sections under the header: Activity Card Voice, Game and Stream. */
  children?: ReactNode;
  /** Classes for the card. */
  className?: string;
}

export function ActivityCard({ user, status = 'online', title = user.name, subtext, image, multiple, onAvatarClick, children, className }: ActivityCardProps) {
  return (
    <article className={cn('overflow-hidden rounded-[16px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-dc-text shadow-[0_1px_4px_0_#00000024]', className)}>
      <header className="grid h-[68px] auto-cols-[24px] grid-flow-col grid-cols-[32px_minmax(20px,auto)] items-center gap-x-3 bg-dc-background-mod-muted p-4">
        <button type="button" aria-label={user.name} className="dc-focus-ring cursor-pointer rounded-full" onClick={onAvatarClick}><Avatar src={user.avatar} status={status} /></button>
        <span className="min-w-0">
          <span className="block truncate text-[16px]/[20px] font-semibold">{title}</span>
          {subtext && <span className="block truncate text-[14px]/[18px] text-dc-text-muted">{subtext}</span>}
        </span>
        {multiple ? <span className="grid size-6 shrink-0 place-items-center rounded-full bg-dc-background-mod-normal text-dc-primary-300"><Icon name="game-controller" size={18} /></span> : image && <img className="size-6 shrink-0 rounded-[4px] object-cover" src={image} alt="" />}
      </header>
      {children}
    </article>
  );
}

interface SectionProps {
  picture: ReactNode;
  title: string;
  subtext?: string;
  time?: string;
  end?: ReactNode;
  /** Makes the picture and the text two buttons. */
  onSelect?: (target: 'server' | 'channel') => void;
  /** A long title takes room from the end of an activity too, and its parts start at the top. */
  isActivity?: boolean;
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

function Section({ picture, title, subtext, time, end, onSelect, isActivity, children, className }: SectionProps) {
  const text = (
    <>
      <span className="block truncate text-[14px]/[18px] font-semibold">{title}</span>
      {subtext && <span className="block truncate text-[12px]/[16px] text-dc-text-muted">{subtext}</span>}
      {time && <span className="block truncate text-[12px]/[16px] text-dc-text-muted">{time}</span>}
    </>
  );
  const textClass = 'flex min-w-0 flex-col justify-center self-stretch';
  return (
    <section className={cn('border-b border-dc-border-subtle p-4 last:border-b-0', className)}>
      <div className={cn('grid grid-flow-col grid-cols-[32px_minmax(20px,auto)] gap-x-3', isActivity ? 'auto-cols-[minmax(0,max-content)] items-start' : 'auto-cols-max items-center')}>
        {onSelect ? <button type="button" tabIndex={-1} aria-hidden className="cursor-pointer" onClick={() => onSelect('server')}>{picture}</button> : picture}
        {onSelect ? <button type="button" className={cn(textClass, 'dc-focus-ring cursor-pointer rounded-[4px] text-left')} onClick={() => onSelect('channel')}>{text}</button> : <span className={textClass}>{text}</span>}
        {end}
      </div>
      {children}
    </section>
  );
}

const PARTY_CUTOUT = 'radial-gradient(circle at 34px 12px, transparent 13.75px, #000 14.25px)';

const PARTY_LIMIT = 2;

function Party({ users }: { users: readonly User[] }) {
  const shown = users.length > PARTY_LIMIT + 1 ? users.slice(0, PARTY_LIMIT) : users;
  const hiddenCount = users.length - shown.length;
  return (
    <span className="flex shrink-0">
      {shown.map(({ name, avatar }, index) => (
        <img key={name} className={cn('size-6 rounded-full object-cover', index > 0 && '-ml-0.5')} style={{ mask: index < shown.length - 1 || hiddenCount > 0 ? PARTY_CUTOUT : undefined }} src={avatar} alt={name} title={name} />
      ))}
      {hiddenCount > 0 && <span className="-ml-0.5 flex h-6 min-w-8 items-center justify-center rounded-[12px] bg-dc-background-base-lower px-1 text-[14px]/[16px] font-semibold">+{Math.min(hiddenCount, 99)}</span>}
    </span>
  );
}

export interface ActivityCardVoiceProps {
  /** The first line. Its initials are the picture when there is no `serverIcon`. They are white in every theme, so in the light one you cannot see them, as in Discord. */
  serverName: string;
  /** The URL of the round server picture at the left. */
  serverIcon?: string;
  /** The voice channel, below the server name. */
  channelName: string;
  /** The people in the channel, as round pictures at the right. Up to three are drawn; from four on, the first two and a number. */
  users: readonly User[];
  /** Called with `server` by a click on the picture, and with `channel` by a click on the text, which joins the channel. */
  onSelect?: (target: 'server' | 'channel') => void;
  /** Classes for the outer box. */
  className?: string;
}

const VOICE_CUTOUT = 'radial-gradient(circle at 26px 26px, transparent 9.75px, #000 10.25px)';

export function ActivityCardVoice({ serverName, serverIcon, channelName, users, onSelect, className }: ActivityCardVoiceProps) {
  return (
    <Section
      picture={
        <span className="relative shrink-0">
          {/* Discord sizes these initials like those of a 30 pixel icon. */}
          <ServerIcon name={serverName} src={serverIcon} size={30} className="rounded-full bg-dc-background-surface-high text-white" style={{ width: 32, height: 32, mask: VOICE_CUTOUT }} />
          <span className="absolute -right-0.5 -bottom-0.5 flex size-4 items-center justify-center rounded-full bg-dc-primary-800 dc-light:bg-dc-primary-300"><Icon name="voice-normal" size={10} /></span>
        </span>
      }
      title={serverName}
      subtext={channelName}
      end={<Party users={users} />}
      onSelect={(target) => onSelect?.(target)}
      className={className}
    />
  );
}

export interface ActivityCardGameProps {
  /** The first line, in bold. */
  title: string;
  /** The line below the title, such as the size of the party. */
  subtext?: string;
  /** The last line, such as "for 2 hours". */
  time?: string;
  /** The URL of the picture at the left. Leave it out to get Discord's picture for an unknown game. */
  image?: string;
  /** The URL of a small round picture on the corner of `image`. */
  smallImage?: string;
  /** The people who play together, as round pictures at the right. Not drawn when there is an `actionLabel`. */
  users?: readonly User[];
  /** Adds a button at the right with these words, such as "Join" or "Ask to Join". */
  actionLabel?: string;
  /** Called by the button that `actionLabel` adds. */
  onAction?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

const SMALL_IMAGE_CUTOUT = 'radial-gradient(circle at 27.2px 27.2px, transparent 7.75px, #000 8.25px)';

export function ActivityCardGame({ title, subtext, time, image = unknownGameImage, smallImage, users = [], actionLabel, onAction, className }: ActivityCardGameProps) {
  const isParty = !actionLabel && users.length > 0;
  return (
    <Section
      isActivity={!isParty}
      picture={
        <span className="relative size-8 shrink-0">
          <img className={cn('size-8 object-cover', !isParty && 'rounded-[4px]')} style={{ mask: smallImage && SMALL_IMAGE_CUTOUT }} src={image} alt="" />
          {smallImage && <img className="absolute -right-1 -bottom-1 size-4 rounded-full object-cover" src={smallImage} alt="" />}
        </span>
      }
      title={title}
      subtext={subtext}
      time={time}
      end={actionLabel ? <Button variant="secondary" size="sm" onClick={onAction}><Icon name="game-controller" size={16} className="mr-1 inline align-[-3px]" />{actionLabel}</Button> : isParty && <Party users={users} />}
      className={className}
    />
  );
}

export interface ActivityCardStreamProps {
  /** Who streams. Their picture and name are the first line. */
  user: User;
  /** The line below the name: the game or window they share. */
  subtext: string;
  /** The URL of a preview of the stream. Leave it out for a stream that just started. */
  image?: string;
  /** Draws a spinner while the preview loads. */
  loading?: boolean;
  /** The words over the preview while you point at it. Discord also writes "Watching Stream" and "Channel is full". */
  actionLabel?: string;
  /** You cannot watch the stream, so the preview cannot be clicked. Say why in `actionLabel`, such as "No permission". */
  disabled?: boolean;
  /** Called when the preview is clicked. */
  onWatch?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function ActivityCardStream({ user, subtext, image, loading, actionLabel = 'Watch Stream', disabled, onWatch, className }: ActivityCardStreamProps) {
  return (
    <Section
      picture={<Avatar src={user.avatar} />}
      title={user.name}
      subtext={subtext}
      end={<span className="rounded-full bg-dc-background-feedback-notification px-2 text-[12px]/[16px] font-semibold text-white uppercase">Live</span>}
      className={className}
    >
      <button type="button" aria-disabled={disabled} className={cn('dc-focus-ring group/preview relative mt-3 flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-[8px] bg-dc-background-mod-normal', disabled && 'cursor-not-allowed')} onClick={disabled ? undefined : onWatch}>
        {loading ? <Spinner /> : image ? <img className="size-full object-contain" src={image} alt="" /> : (
          <span className="flex size-full flex-col gap-2 py-2 text-center text-[14px]/[18px]">
            <img className="mx-2 rounded-[8px]" src={streamStartedImage} alt="" />
            Stream just started. Get in here!
          </span>
        )}
        <span className="absolute rounded-[24px] bg-black/60 px-4 py-[7px] text-[14px]/[18px] font-medium text-white opacity-0 transition-opacity duration-170 ease-[ease] group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">{actionLabel}</span>
      </button>
    </Section>
  );
}
