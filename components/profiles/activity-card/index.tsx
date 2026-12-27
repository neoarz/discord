import { useState, type MouseEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type Status, type User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Button } from '#components/button';
import { DisplayName } from '#components/display-name';
import { Icon } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';
import { Spinner } from '#components/spinner';
import twitchImage from '#assets/connections/twitch.png';
import streamStartedImage from '#assets/stream-started.svg';
import unknownGameImage from '#assets/unknown-game.svg';

export interface ActivityCardProps {
  /** Whose picture is at the left, with its decoration. A `movingDecoration` moves while you point at it. Their name is the first line in the font of their `nameStyle`, unless you set `title`. */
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
  /** Draws it as while the menu of the card is open. */
  open?: boolean;
  /** Called by a click on the card, which opens a menu in Discord. A click on a button in it does not count. */
  onClick?: () => void;
  /** Called by a click on the line under the name or on the picture of the game. */
  onGame?: () => void;
  /** Called when the picture of the person is clicked. Without it, that is a click on the card. */
  onAvatarClick?: () => void;
  /** The sections under the header: Activity Card Voice, Game and Stream. */
  children?: ReactNode;
  /** Classes for the card. */
  className?: string;
}

export function ActivityCard({ user, status = 'online', title, subtext, image, multiple, open, onClick, onGame, onAvatarClick, children, className }: ActivityCardProps) {
  const [hasPointer, setHasPointer] = useState(false);
  const Game = onGame ? 'button' : 'span';
  const gameProps = onGame && ({ type: 'button', onClick: onGame } as const);

  function openFromCard({ target }: MouseEvent) {
    if (target instanceof Element && !target.closest('button, a, [role="button"]')) onClick?.();
  }

  return (
    <article onClick={openFromCard} className={cn('relative cursor-pointer overflow-hidden rounded-[16px] border border-dc-border-subtle bg-dc-background-base-low font-dc text-dc-text shadow-[0_1px_4px_0_#00000024] outline-dc-focus-ring hover:bg-dc-background-surface-higher has-[>button:focus-visible]:outline-4', open && 'bg-dc-background-surface-higher', className)}>
      <button type="button" aria-label={`${user.name}, Actions`} aria-haspopup="menu" aria-expanded={open} className="pointer-events-none absolute inset-0 outline-none" onClick={onClick} />
      <header className="grid h-[68px] auto-cols-[24px] grid-flow-col grid-cols-[32px_minmax(20px,auto)] items-center gap-x-3 bg-dc-background-mod-muted p-4">
        <Avatar src={user.avatar} aria-label={user.name} status={status} decoration={user.decoration} movingDecoration={hasPointer ? user.movingDecoration : undefined} onClick={onAvatarClick} onMouseEnter={() => setHasPointer(true)} onMouseLeave={() => setHasPointer(false)} />
        <span className="min-w-0">
          <span className="block truncate text-[16px]/[20px] font-semibold">{title ?? <DisplayName font={user.nameStyle?.font} className="text-inherit">{user.name}</DisplayName>}</span>
          {subtext && <Game {...gameProps} className={cn('block w-full truncate text-left text-[14px]/[18px] text-dc-text-muted', onGame && 'dc-focus-ring cursor-pointer hover:underline')}>{subtext}</Game>}
        </span>
        {(multiple || image) && <Game {...gameProps} aria-label={onGame && subtext} className={cn('shrink-0', onGame && 'dc-focus-ring cursor-pointer rounded-[4px]')}>{multiple ? <span className="grid size-6 place-items-center rounded-full bg-dc-background-mod-normal text-dc-primary-300"><Icon name="game-controller" size={18} /></span> : <img className="size-6 rounded-[4px] object-cover" src={image} alt="" />}</Game>}
      </header>
      {children}
    </article>
  );
}

interface SectionProps {
  picture: ReactNode;
  onGame?: () => void;
  title: ReactNode;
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

function Section({ picture, title, subtext, time, end, onSelect, onGame, isActivity, children, className }: SectionProps) {
  const text = (
    <>
      <span className="block truncate text-[14px]/[18px] font-semibold">{onGame ? <button type="button" className="dc-focus-ring max-w-full cursor-pointer truncate align-top hover:underline" onClick={onGame}>{title}</button> : title}</span>
      {subtext && <span className="block truncate text-[12px]/[16px] text-dc-text-muted">{subtext}</span>}
      {time && <span className="block truncate text-[12px]/[16px] text-dc-text-muted">{time}</span>}
    </>
  );
  const textClass = 'flex min-w-0 flex-col justify-center self-stretch';
  return (
    <section className={cn('border-b border-dc-border-subtle p-4 last:border-b-0', className)}>
      <div className={cn('grid grid-flow-col grid-cols-[32px_minmax(20px,auto)] gap-x-3', isActivity ? 'auto-cols-[minmax(0,max-content)] items-start' : 'auto-cols-max items-center')}>
        {onGame ? <button type="button" aria-label={typeof title === 'string' ? title : undefined} className="dc-focus-ring grid cursor-pointer rounded-[4px]" onClick={onGame}>{picture}</button> : onSelect ? <button type="button" tabIndex={-1} aria-hidden className="cursor-pointer" onClick={() => onSelect('server')}>{picture}</button> : picture}
        {onSelect ? <button type="button" className={cn(textClass, 'dc-focus-ring cursor-pointer rounded-[4px] text-left hover:*:underline')} onClick={() => onSelect('channel')}>{text}</button> : <span className={textClass}>{text}</span>}
        {end}
      </div>
      {children}
    </section>
  );
}

const PARTY_CUTOUT = 'radial-gradient(circle at 34px 12px, transparent 13.75px, #000 14.25px)';

const PARTY_LIMIT = 2;

type PartyMember = User | 'unknown' | 'empty';

function Party({ users, onMember }: { users: readonly PartyMember[]; onMember?: (user: User) => void }) {
  const shown = users.length > PARTY_LIMIT + 1 ? users.slice(0, PARTY_LIMIT) : users;
  const hiddenCount = users.length - shown.length;
  return (
    <span className="flex shrink-0">
      {shown.map((member, index) => {
        const mask = index < shown.length - 1 || hiddenCount > 0 ? PARTY_CUTOUT : undefined;
        const look = cn('size-6 rounded-full', index > 0 && '-ml-0.5');
        if (member === 'empty') return <span key={index} className={look} />;
        if (member === 'unknown') return (
          <span key={index} className={cn(look, 'grid place-items-center bg-dc-primary-500 text-dc-text-muted dc-light:bg-dc-primary-160')} style={{ mask }}>
            <svg aria-hidden className="size-4 fill-current" viewBox="0 0 24 24"><path d="M12 14C7.289 14 4 16.467 4 20V22H20V20C20 16.467 16.711 14 12 14ZM11 19C10.447 19 10 18.553 10 18C10 17.447 10.447 17 11 17C11.553 17 12 17.447 12 18C12 18.553 11.553 19 11 19ZM14 19C13.447 19 13 18.553 13 18C13 17.447 13.447 17 14 17C14.553 17 15 17.447 15 18C15 18.553 14.553 19 14 19Z" /><path d="M18 6H17.91C17.432 3.167 14.967 1 12 1C9.033 1 6.568 3.167 6.09 6H6C4.896 6 4 6.896 4 8V9C4 10.104 4.896 11 6 11C6 12.102 6.897 13 8 13H16C17.104 13 18 12.102 18 11C19.104 11 20 10.104 20 9V8C20 6.896 19.104 6 18 6ZM16 10H8V6H16V10Z" /></svg>
          </span>
        );
        return (
          <Tooltip key={member.name} label={member.name}>
            <button type="button" aria-label={member.name} className={cn(look, 'dc-focus-ring cursor-pointer')} style={{ mask }} onClick={() => onMember?.(member)}>
              <img className="size-6 rounded-full object-cover" src={member.avatar} alt="" />
            </button>
          </Tooltip>
        );
      })}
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
  users: readonly PartyMember[];
  /** Open a known participant's profile. */
  onMember?: (user: User) => void;
  /** Called with `server` by a click on the picture, and with `channel` by a click on the text, which joins the channel. */
  onSelect?: (target: 'server' | 'channel') => void;
  /** Classes for the outer box. */
  className?: string;
}

const VOICE_CUTOUT = 'radial-gradient(circle at 26px 26px, transparent 9.75px, #000 10.25px)';

export function ActivityCardVoice({ serverName, serverIcon, channelName, users, onMember, onSelect, className }: ActivityCardVoiceProps) {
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
      end={<Party users={users} onMember={onMember} />}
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
  users?: readonly PartyMember[];
  /** Open a known participant's profile. */
  onMember?: (user: User) => void;
  /** Open the game from the picture or its name. */
  onGame?: () => void;
  /** For a song on Spotify: the picture has square corners, and Spotify's logo on its corner when more than one person listens. */
  spotify?: boolean;
  /** Adds a button at the right with these words, such as "Join" or "Ask to Join". */
  actionLabel?: string;
  /** Called by the button that `actionLabel` adds. */
  onAction?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

const SMALL_IMAGE_CUTOUT = 'radial-gradient(circle at 27.2px 27.2px, transparent 7.75px, #000 8.25px)';

export function ActivityCardGame({ title, subtext, time, image = unknownGameImage, smallImage, users = [], onMember, onGame, spotify, actionLabel, onAction, className }: ActivityCardGameProps) {
  const isParty = !actionLabel && users.length > 0;
  return (
    <Section
      isActivity={!isParty || spotify}
      onGame={onGame}
      picture={
        <span className="relative size-8 shrink-0">
          <img className={cn('size-8 object-cover', !isParty && !spotify && 'rounded-[4px]')} style={{ mask: smallImage && SMALL_IMAGE_CUTOUT }} src={image} alt="" />
          {spotify && users.length > 1 && <Icon name="spotify-brand" size={16} className="absolute -right-1 -bottom-1 text-dc-platform-spotify" />}
          {smallImage && <img className="absolute -right-1 -bottom-1 size-4 rounded-full object-cover" src={smallImage} alt="" />}
        </span>
      }
      title={title}
      subtext={subtext}
      time={time}
      end={actionLabel ? <Button variant="secondary" size="sm" onClick={onAction}><Icon name="game-controller" size={16} className="mr-1 inline align-[-3px]" />{actionLabel}</Button> : isParty && <Party users={users} onMember={onMember} />}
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
      title={<DisplayName font={user.nameStyle?.font} className="text-inherit">{user.name}</DisplayName>}
      subtext={subtext}
      end={<span className="rounded-full bg-dc-background-feedback-notification px-2 text-[12px]/[16px] font-semibold text-white uppercase">Live</span>}
      className={className}
    >
      <button type="button" aria-disabled={disabled} className={cn('dc-focus-ring group/preview relative mt-3 flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-[8px] bg-dc-background-mod-normal')} onClick={disabled ? undefined : onWatch}>
        {loading ? <Spinner /> : image ? <img className="size-full object-contain" src={image} alt="" /> : (
          <span className="flex size-full flex-col gap-2 py-2 text-center text-[14px]/[18px]">
            <img className="mx-2 rounded-[8px]" src={streamStartedImage} alt="" />
            {actionLabel === 'No permission' ? actionLabel : 'Stream just started. Get in here!'}
          </span>
        )}
        <span className="absolute rounded-[24px] bg-black/60 px-4 py-[7px] text-[14px]/[18px] font-medium text-white opacity-0 transition-opacity duration-170 ease-[ease] group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">{actionLabel}</span>
      </button>
    </Section>
  );
}

export interface ActivityCardTwitchProps {
  /** The first line, usually Twitch. */
  title: string;
  /** The line below it: what they stream. */
  subtext?: string;
  /** The URL of a preview of the stream. */
  image?: string;
  /** Where a click on the preview leads. */
  href?: string;
  /** Who streams, as a small picture at the right. Only needed when more than one person takes part. */
  user?: User;
  /** Classes for the outer box. */
  className?: string;
}

export function ActivityCardTwitch({ title, subtext, image, href, user, className }: ActivityCardTwitchProps) {
  return (
    <Section picture={<img className="size-8" src={twitchImage} alt="" />} title={title} subtext={subtext} end={user && <Avatar src={user.avatar} aria-label={user.name} size={24} />} className={className}>
      {image && (
        <a href={href} target="_blank" rel="noreferrer" aria-label={subtext ?? title} className="dc-focus-ring group/preview relative mt-3 block aspect-video cursor-pointer rounded-[4px]">
          <img className="size-full rounded-[4px] object-cover" src={image} alt="" />
          <svg aria-hidden viewBox="0 0 32 32" className="absolute top-1/2 left-1/2 size-8 -translate-1/2 opacity-75 group-hover/preview:opacity-100"><circle cx="16" cy="16" r="16" fill="#18191c" /><path d="m12.3333 10.002v12l10-6z" fill="#b9bbbe" /></svg>
        </a>
      )}
    </Section>
  );
}

export interface ActivityCardEmbeddedProps {
  /** The name of the activity. */
  title: string;
  /** The URL of its icon. */
  icon?: string;
  /** The time at the right, such as "05:12 elapsed". */
  time?: string;
  /** The URL of a wide picture of the activity, drawn behind the people. */
  image?: string;
  /** The people in it. Four pictures are drawn at most. */
  users: readonly User[];
  /** Called by the button Join. */
  onJoin?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function ActivityCardEmbedded({ title, icon = unknownGameImage, time, image, users, onJoin, className }: ActivityCardEmbeddedProps) {
  return (
    <section className={cn('border-b border-dc-border-subtle p-4 text-[14px]/[18px] last:border-b-0', className)}>
      <div className="mb-2 flex items-center">
        <img className="mr-2 size-6 rounded-[8px]" src={icon} alt="" />
        <span className="flex-1 font-semibold">{title}</span>
        {time && <span className="text-dc-text-muted">{time}</span>}
      </div>
      <div className="relative flex aspect-video items-center justify-center rounded-[12px] bg-black">
        {image && <img className="h-auto max-h-full w-full rounded-[12px] object-cover" src={image} alt="" />}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[12px] bg-dc-opacity-black-60">
          <AvatarPile users={users} max={4} size={32} showNames />
          <Button variant="primary" size="sm" onClick={onJoin}>Join</Button>
        </div>
      </div>
    </section>
  );
}
