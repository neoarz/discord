import { useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Badge } from '#components/badge';
import { Button } from '#components/button';
import { ChannelIcon } from '#components/channel-icon';
import { EmojiButton } from '#components/emoji-button';
import { Icon, type IconName } from '#components/icon';
import { Markdown, MarkdownInline } from '#components/markdown';
import { ServerIcon } from '#components/server-icon';
import { Spinner } from '#components/spinner';
import { TextButton } from '#components/text-button';
import { Tooltip } from '#components/tooltip';
import type { UserProfileType } from './user-profile-header';
import profilePreviewImage from '#assets/profile-preview.svg';
import streamStartedImage from '#assets/stream-started.svg';

const SECTION_TITLES = {
  default: 'font-semibold text-dc-text',
  strong: 'font-semibold text-dc-text-strong',
  subtle: 'font-medium text-dc-text-subtle',
} as const;

export interface UserProfileSectionProps {
  /** The small heading. */
  title: string;
  /** The color of the heading. Discord uses `strong` in the sidebar and `subtle` in the full profile. */
  variant?: keyof typeof SECTION_TITLES;
  /** A small icon after the heading. */
  icon?: IconName;
  /** What stands under the heading. */
  children: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function UserProfileSection({ title, variant = 'default', icon, children, className }: UserProfileSectionProps) {
  return (
    <section className={cn('flex flex-col gap-2 font-dc has-[>h2:only-child]:hidden', className)}>
      <h2 className={cn('flex items-center gap-0.5 text-[12px]/[16px] select-none', SECTION_TITLES[variant])}>{title}{icon && <Icon name={icon} size={12} />}</h2>
      {children}
    </section>
  );
}

export function UserProfileCard({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('relative shrink-0 rounded-[8px] bg-dc-user-profile-overlay-background p-2 font-dc dc-light:border dc-light:border-dc-border-muted group-data-[discord-theme=dark]/profile:border-0!', className)} {...props} />;
}

export interface UserProfileRequestApplication {
  /** The name of the app where the request started. */
  readonly name: string;
  /** The URL of its icon. */
  readonly icon: string;
}

export interface UserProfileFriendRequestProps {
  /** The form of the profile around it. In `modal` the Accept button is gray. */
  type?: UserProfileType;
  /** Where the request came from. */
  application?: UserProfileRequestApplication;
  /** The request is for a Game Friend. Needs `application`. */
  game?: boolean;
  /** Who sent the request. */
  name: string;
  /** The message with the request. It is hidden until you click View Request. */
  note?: string;
  /** Called by the Accept button. */
  onAccept?: () => void;
  /** Called by the Ignore button. */
  onIgnore?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function UserProfileFriendRequest({ type, name, note, application, game, onAccept, onIgnore, className }: UserProfileFriendRequestProps) {
  return (
    <UserProfileCard className={cn('flex flex-col gap-2 overflow-hidden px-3 py-2.5', className)}>
      <span className="text-[14px]/[18px]">
        <strong className="font-semibold">{name}</strong> sent you a {game && application ? <strong className="font-semibold">Game Friend</strong> : 'friend'} request{application && <> from <img src={application.icon} alt="" className="inline-block size-4 rounded-[4px] align-bottom" /> <strong className="font-semibold">{application.name}</strong></>}.
      </span>
      {note && <RequestNote key={JSON.stringify([name, application?.name, game, note])} note={note} />}
      <div className="flex items-center gap-2">
        <Button variant={type === 'modal' ? 'secondary' : 'primary'} size="sm" onClick={onAccept}>Accept</Button>
        <Button variant="secondary" size="sm" onClick={onIgnore}>Ignore</Button>
      </div>
    </UserProfileCard>
  );
}

function RequestNote({ note }: { note: string }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="relative rounded-[4px] border border-dc-border-muted bg-dc-background-mod-subtle p-3">
      {!revealed && <div className="absolute inset-0 flex items-center justify-center"><Button variant="secondary" size="sm" icon="eye" onClick={() => setRevealed(true)}>View Request</Button></div>}
      <div className={cn('text-[16px]/[20px] font-medium', !revealed && 'invisible')}>{note}</div>
    </div>
  );
}

export interface UserProfileProvisionalProps {
  /** The URL of the icon before the game name. */
  gameIcon?: string;
  /** The game they come from, written as "This Minecraft user". */
  game?: string;
  /** Called by the link Learn more. */
  onLearnMore?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function UserProfileProvisional({ game, gameIcon, onLearnMore, className }: UserProfileProvisionalProps) {
  return (
    <UserProfileCard className={cn('p-3 group-data-[profile-type=sidebar]/profile:p-2', className)}>
      <UserProfileSection title="Provisional Account" variant="strong" icon="circle-error">
        <p className="text-[12px]/[16px] text-dc-text">
          This {game && <><strong className="inline-block font-semibold">{gameIcon && <img src={gameIcon} alt="" className="ms-0.5 me-1 inline-block h-[1.33em] w-auto align-text-bottom" />}{game}</strong>{' '}</>}user does not have a Discord account yet so some features may be limited. <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onLearnMore}>Learn more</button>
        </p>
      </UserProfileSection>
    </UserProfileCard>
  );
}

export interface UserProfileAboutProps {
  /** The text, in Discord Markdown. */
  children: string;
  /** Cuts the text after three lines. A longer one gets the button View Full Bio. */
  clamped?: boolean;
  /** Called by the button View Full Bio. Needs `clamped`. */
  onExpand?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

const ABOUT_HEIGHT = 57.75;

export function UserProfileAbout({ children, clamped, onExpand, className }: UserProfileAboutProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const [isLong, setIsLong] = useState(false);

  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text) return;
    const measure = () => setIsLong(text.scrollHeight > ABOUT_HEIGHT);
    measure();
    // In a popout it has no height until that opens.
    const size = new ResizeObserver(measure);
    size.observe(text);
    return () => size.disconnect();
  }, [children]);

  return (
    <div className={className}>
      <div ref={textRef} onBlur={({ currentTarget }) => (currentTarget.scrollTop = 0)} className={cn('text-[14px]/[18px] wrap-break-word', clamped ? 'line-clamp-3 text-dc-text-strong' : 'text-dc-text')}><Markdown type="bio" className="text-[14px]/[18px]">{children}</Markdown></div>
      {clamped && isLong && <button type="button" className="dc-focus-ring mt-4 block cursor-pointer rounded-[4px] font-dc text-[12px]/[16px] text-dc-text-strong hover:underline" onClick={onExpand}>View Full Bio</button>}
    </div>
  );
}

const SHARED_ROW = '*:data-discord-text-button:min-w-[calc(50%-8px)] *:data-discord-text-button:flex-auto';

const ACTIVITY_SIZES = {
  sm: { card: '', label: '', body: 'gap-2', image: 'size-[60px]', smallImage: 'size-6', icon: 60, actions: SHARED_ROW },
  md: { card: '', label: 'text-[14px]/[18px]', body: 'gap-2', image: 'size-[60px]', smallImage: 'size-6', icon: 60, actions: SHARED_ROW },
  lg: { card: 'rounded-[12px] p-3', label: '', body: 'gap-3', image: 'size-[100px]', smallImage: 'size-8', icon: 100, actions: '' },
} as const;

export type UserProfileActivityAction = 'open' | 'picture' | 'title' | 'more' | 'watch' | 'channel' | 'server';

/** A name in the middle of a line. A button could not wrap with the text around it. */
function pressable(onPress: () => void) {
  return {
    role: 'button',
    tabIndex: 0,
    onClick: onPress,
    onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onPress();
    },
  } as const;
}

const CARD_LINK = 'dc-focus-ring max-w-full cursor-pointer text-left hover:underline';

interface ActivityCardProps {
  /** The size of the card: `sm` for the popout, `md` for the sidebar, `lg` for the full profile. */
  size?: keyof typeof ACTIVITY_SIZES;
  /** Draws the edge of another card below, for someone with more activities. */
  stacked?: boolean;
  /** Called with what was clicked: `open` for the card, `picture`, `title` for the text of a game, `more` for the three dots, `watch` for the preview of a stream, or `channel` and `server`. At `lg` the card itself cannot be clicked. */
  onAction?: (action: UserProfileActivityAction) => void;
  /** The [buttons](/components/button) at the bottom, at size `sm`. */
  children?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

interface ActivityFrameProps extends ActivityCardProps {
  label: ReactNode;
  /** Picture at the left. */
  visual?: ReactNode;
  /** Between the text and the buttons. */
  footer?: ReactNode;
  details?: ReactNode;
}

function ActivityFrame({ size = 'sm', stacked, label, visual, details, footer, onAction, children, className }: ActivityFrameProps) {
  const { card, label: labelClass, body, actions } = ACTIVITY_SIZES[size];
  const buttons = children && <div className={cn('mt-1 flex flex-wrap items-center gap-2', actions)}>{children}</div>;

  function openFromCard(event: MouseEvent<HTMLElement>) {
    if (size !== 'lg' && event.target instanceof Element && !event.target.closest('button, a, [role="button"]')) onAction?.('open');
  }

  return (
    <div className={cn('group/activity relative', stacked && 'pb-2', className)} onClick={openFromCard}>
      <UserProfileCard className={cn('z-1 flex flex-col gap-2', card, size !== 'lg' && 'cursor-pointer hover:bg-dc-user-profile-overlay-background-hover', stacked && 'shadow-dc-low transition-transform duration-200 ease-in-out group-hover/activity:-translate-y-0.5 group-focus-within/activity:-translate-y-0.5')}>
        {size !== 'lg' && <button type="button" aria-label="View All Activity" className="dc-focus-ring pointer-events-none absolute inset-0 rounded-[8px]" onClick={() => onAction?.('open')} />}
        <div className="flex justify-between gap-1">
          <span className={cn('flex min-w-0 items-center gap-1 text-[12px]/[16px] font-medium text-dc-text-strong', labelClass)}>{label}</span>
          <Tooltip label="More"><button type="button" aria-label="More" onClick={() => onAction?.('more')} className="dc-focus-ring mr-1 flex cursor-pointer items-center rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover"><Icon name="more-horizontal" size={16} /></button></Tooltip>
        </div>
        <div className={cn('flex', body)}>
          {visual}
          {details && (
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 text-[12px]/[16px] text-dc-text">
              {details}
              {size === 'lg' && buttons}
            </div>
          )}
        </div>
        {footer}
        {(size !== 'lg' || !details) && buttons}
      </UserProfileCard>
      {stacked && <button type="button" aria-label="View More" onClick={() => onAction?.('open')} className="dc-focus-ring absolute inset-x-2 top-[calc(100%-8px)] h-2 cursor-pointer overflow-hidden transition-[height,translate] duration-200 ease-in-out group-hover/activity:h-3 group-hover/activity:-translate-y-0.5 group-focus-within/activity:h-3 group-focus-within/activity:-translate-y-0.5"><span className="absolute inset-x-0 bottom-0 h-6 rounded-[8px] border-dc-border-muted bg-dc-user-profile-overlay-background hover:bg-dc-user-profile-overlay-background-hover dc-light:border group-data-[discord-theme=dark]/profile:border-0!" /></button>}
    </div>
  );
}

export interface UserProfileActivityProps extends ActivityCardProps {
  /** The small line at the top, such as "Playing" or "Listening to Spotify". */
  label: string;
  /** A small logo after the label, such as `spotify-neutral`. With `crunchyroll-neutral` the picture is upright, like a poster. */
  platformIcon?: IconName;
  /** The name of the game or song, in bold. */
  title: string;
  /** The lines under the title. Each needs a different text. */
  details?: readonly string[];
  /** Artists on a song, in the order they appear below the track. */
  artists?: readonly string[];
  /** Called when the track title is clicked. */
  onTrack?: () => void;
  /** Called with the artist that was clicked. */
  onArtist?: (artist: string) => void;
  /** The URL of the picture at the left. Without one, or if it does not load, there is an icon for an unknown game. */
  image?: string;
  /** The URL of a small round picture on the corner of `image`. */
  smallImage?: string;
  /** The time since the start, in green, such as "1:23:45". */
  elapsed?: string;
  /** The green icon before `elapsed`. */
  timeIcon?: IconName;
  /** Adds the words New Player with an icon. */
  newPlayer?: boolean;
  /** How many days in a row they played, written as "3x Streak". */
  streak?: number;
  /** More facts in the same row, such as the icon `fire` with "Trending". */
  tags?: readonly {
    /** The icon before the text. */
    readonly icon: IconName;
    /** The text. Each tag needs a different one. */
    readonly label: string;
  }[];
  /** The group they play in, such as "Survival (2 of 4)". */
  party?: string;
  /** A bar that shows how far a song is, between two times. */
  progress?: {
    /** The time at the left of the bar, such as "01:05". */
    readonly elapsed: string;
    /** The length of the song at the right of the bar, such as "03:20". */
    readonly duration: string;
    /** How much of the bar is filled, from 0 to 100. */
    readonly percent: number;
  };
}

const textClass = (size: ActivityCardProps['size']) => (size === 'lg' ? 'block' : 'block truncate');

export function UserProfileActivity({ label, platformIcon, title, details = [], artists, onTrack, onArtist, image, smallImage, elapsed, timeIcon = 'game-controller', newPlayer, streak, tags = [], party, progress, size = 'sm', ...props }: UserProfileActivityProps) {
  const { image: imageClass, smallImage: smallImageClass, icon } = ACTIVITY_SIZES[size];
  const [failedImage, setFailedImage] = useState<string>();
  const hasImage = image !== undefined && failedImage !== image;
  const Picture = hasImage ? 'button' : 'span';
  const isSong = Boolean(onTrack || artists?.length);
  const Lines = hasImage && !isSong ? 'button' : 'div';
  return (
    <ActivityFrame
      size={size}
      label={<><span className="truncate">{label}</span>{platformIcon && <Icon name={platformIcon} size={12} className="shrink-0 text-dc-icon-muted" />}</>}
      visual={
        <Picture {...(hasImage && { type: 'button', 'aria-label': title, onClick: () => props.onAction?.('picture') })} className={cn('relative shrink-0', hasImage && IMAGE_HOVER, imageClass, hasImage && platformIcon === 'crunchyroll-neutral' && 'aspect-2/3 h-auto self-start')}>
          {hasImage ? <img className={cn('size-full rounded-[8px] object-cover', smallImage && ACTIVITY_CUTOUT[size === 'lg' ? 'lg' : 'sm'])} src={image} alt="" onError={() => setFailedImage(image)} /> : <Icon name="unknown-game" size={icon} className="text-white dc-light:text-black" />}
          {smallImage && <img className={cn('absolute -right-1 -bottom-1 rounded-full object-cover', smallImageClass)} src={smallImage} alt="" />}
        </Picture>
      }
      details={
        <>
          <Lines {...(Lines === 'button' && { type: 'button', onClick: () => props.onAction?.('title') })} className={cn('block overflow-hidden', Lines === 'button' && [CARD_LINK, 'w-max'])}>
            <span className={cn(textClass(size), 'text-[14px]/[18px] font-semibold')}>
              {isSong ? <button type="button" className="dc-focus-ring max-w-full cursor-pointer truncate align-top hover:underline" onClick={onTrack}>{title}</button> : title}
            </span>
            {artists && artists.length > 0 && <span className={textClass(size)}>{artists.map((artist, index) => (
              <span key={artist}>{index > 0 && ', '}<button type="button" className="dc-focus-ring cursor-pointer hover:underline" onClick={() => onArtist?.(artist)}>{artist}</button></span>
            ))}</span>}
            {details.map((line) => <span key={line} className={textClass(size)}>{line}</span>)}
          </Lines>
          {(elapsed || party || newPlayer || streak !== undefined || tags.length > 0) && (
            <div className="flex flex-wrap items-center gap-x-2">
              {party && <span className="flex max-w-full items-center gap-1 text-dc-text-subtle"><Icon name="group" size={12} className="shrink-0" /><span className="truncate">{party}</span></span>}
              {elapsed && <span className="flex items-center gap-1 text-dc-text-feedback-positive"><Icon name={timeIcon} size={12} />{elapsed}</span>}
              {newPlayer && <span className="flex max-w-full items-center gap-1 text-dc-text-subtle"><Icon name="new-user-simple" size={12} className="shrink-0" /><span className="truncate">New Player</span></span>}
              {streak !== undefined && <span className="flex max-w-full items-center gap-1 text-dc-text-subtle" aria-label={`${streak} day streak`}><Icon name="flash" size={12} className="shrink-0" /><span className="truncate">{streak}x Streak</span></span>}
              {tags.map(({ icon: tagIcon, label: text }) => <span key={text} className="flex max-w-full items-center gap-1 text-dc-text-subtle"><Icon name={tagIcon} size={12} className="shrink-0" /><span className="truncate">{text}</span></span>)}
            </div>
          )}
          {progress && (
            <div className="flex items-center gap-2 font-dc-mono">
              {progress.elapsed}
              <span role="progressbar" aria-label="Playback progress" aria-valuenow={progress.percent} aria-valuetext={`${progress.elapsed} of ${progress.duration}`} className="h-0.5 flex-1 rounded-[2px] bg-dc-background-mod-normal"><span className="block h-full min-w-1 rounded-[inherit] bg-dc-interactive-text-active" style={{ width: `${progress.percent}%` }} /></span>
              {progress.duration}
            </div>
          )}
        </>
      }
      {...props}
    />
  );
}

const IMAGE_HOVER = "cursor-pointer after:absolute after:inset-0 after:rounded-[8px] after:bg-black after:opacity-0 after:transition-opacity after:duration-170 after:ease-[ease] after:content-[''] hover:after:opacity-20";

const ACTIVITY_CUTOUT = {
  sm: 'mask-[radial-gradient(circle_at_52px_52px,transparent_13.5px,#000_14px)]',
  lg: 'mask-[radial-gradient(circle_at_88px_88px,transparent_19.5px,#000_20px)]',
} as const;

const VOICE_CIRCLES = [
  [{ left: 15, top: 15, size: 28 }],
  [{ left: 7, top: 7, size: 20 }, { left: 25, top: 25, size: 26 }],
  [{ left: 10, top: 5, size: 18 }, { left: 31, top: 15, size: 22 }, { left: 5, top: 29, size: 24 }],
  [{ left: 5, top: 5, size: 22 }, { left: 33, top: 7, size: 18 }, { left: 7, top: 33, size: 18 }, { left: 31, top: 31, size: 22 }],
] as const;

const LARGE_VOICE_CIRCLES = [
  [{ left: 23, top: 23, size: 52 }],
  [{ left: 13, top: 13, size: 32 }, { left: 41, top: 41, size: 44 }],
  [{ left: 14, top: 9, size: 31 }, { left: 53, top: 27, size: 34 }, { left: 11, top: 52, size: 36 }],
  [{ left: 10, top: 10, size: 36 }, { left: 57, top: 10, size: 31 }, { left: 10, top: 57, size: 31 }, { left: 52, top: 52, size: 36 }],
] as const;

interface VoiceChannelProps extends Pick<ActivityCardProps, 'onAction'> {
  /** The size of the card: `sm` for the popout, `md` for the sidebar, `lg` for the full profile. */
  size?: ActivityCardProps['size'];
  /** The small line at the top. "In a call" and "In a stage" also change the icon and leave out the status. */
  label?: string;
  /** The name of the voice channel or call. */
  channel: string;
  /** The server, written as "in Game Night". Leave it out for a call between friends. */
  serverName?: string;
  /** Adds a lock to the channel icon. */
  private?: boolean;
  /** Adds a warning sign to the channel icon. */
  ageRestricted?: boolean;
}

export interface UserProfileVoiceActivityProps extends ActivityCardProps, VoiceChannelProps {
  /** For your own card: adds an icon whose tooltip says who can see it. */
  own?: boolean;
  /** The channel status, with emoji and other small Markdown. */
  status?: string;
  /** Called when the status is clicked. It adds a pencil, and an invitation to set a status when there is none. */
  onEditStatus?: () => void;
  /** The people in the channel. Four circles are drawn; with more people, one of them is a number. */
  users: readonly User[];
}

const VOICE_ICON = 'relative top-px mr-0.5 inline align-baseline text-dc-text';

function VoiceChannel({ size, channel, serverName, label, private: isPrivate, ageRestricted, onAction }: VoiceChannelProps) {
  return (
    <div className="overflow-hidden">
      <span className="block text-[14px]/[18px] font-semibold break-all">
        {label === 'In a call'
          ? <Icon name="phone-call" size={12} className={VOICE_ICON} />
          : <ChannelIcon type={label === 'In a stage' ? 'stage' : 'voice'} private={isPrivate} ageRestricted={ageRestricted} size={12} className={VOICE_ICON} />}
        <span {...pressable(() => onAction?.('channel'))} className={CARD_LINK}>{channel}</span>
      </span>
      {serverName && <button type="button" className={cn(textClass(size), CARD_LINK, 'w-max wrap-anywhere')} onClick={() => onAction?.('server')}>in {serverName}</button>}
    </div>
  );
}

function VoiceStatus({ status, onEditStatus, size }: Pick<UserProfileVoiceActivityProps, 'status' | 'onEditStatus' | 'size'>) {
  if (!status && !onEditStatus) return null;
  const text = (
    <span className={cn(textClass(size), 'w-max max-w-full text-dc-text-subtle [&_strong]:font-semibold group-hover/status:max-w-[calc(100%-16px)] group-focus-within/status:max-w-[calc(100%-16px)]')}>
      {status ? <MarkdownInline type="voice-status">{status}</MarkdownInline> : 'Set a channel status'}
    </span>
  );
  if (!onEditStatus) return text;
  return (
    <button type="button" onClick={onEditStatus} className="group/status dc-focus-ring flex w-max max-w-full cursor-pointer items-center gap-1 text-left hover:underline">
      {text}
      <Icon name="pencil" size={12} className={cn('shrink-0 text-dc-text-subtle', status && 'invisible group-hover/status:visible group-focus-within/status:visible')} />
    </button>
  );
}

export function UserProfileVoiceActivity({ label = 'In voice', channel, serverName, private: isPrivate, ageRestricted, users, own, status, onEditStatus, size = 'sm', ...props }: UserProfileVoiceActivityProps) {
  const isLarge = size === 'lg';
  const circles = (isLarge ? LARGE_VOICE_CIRCLES : VOICE_CIRCLES)[users.length > 3 ? 3 : users.length === 3 ? 2 : users.length === 2 ? 1 : 0];
  const hidden = users.length - circles.length + 1;
  const hiddenIndex = users.length <= 4 ? -1 : hidden >= 10 ? 3 : 1;
  return (
    <ActivityFrame
      size={size}
      label={
        <>
          <span className="truncate">{label}</span>
          {own && <Tooltip label={label === 'In a call' ? 'Only visible to people with access to this chat' : 'Only visible to people with access to this channel'}><Icon name="circle-information" size={12} className="shrink-0" /></Tooltip>}
        </>
      }
      visual={
        <span className={cn("relative shrink-0 rounded-[8px] border border-dc-border-subtle bg-dc-card-background before:absolute before:inset-0 before:rounded-[inherit] before:bg-dc-background-mod-subtle before:content-[''] group-data-themed/profile:bg-dc-background-mod-strong group-data-themed/profile:before:hidden group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-white/52", ACTIVITY_SIZES[size].image)}>
          {circles.map(({ left, top, size: circle }, index) => {
            const style = { left, top, width: circle, height: circle };
            const user = users[index];
            const shape = cn('absolute rounded-full shadow-dc-high outline-2 outline-dc-background-surface-highest group-data-themed/profile:outline-white/24 group-data-themed/profile:group-data-[discord-theme=light]/profile:outline-white/72', isLarge && 'outline-3');
            if (index === hiddenIndex) return <span key="more" className={cn(shape, 'flex items-center justify-center bg-dc-background-surface-highest text-[10px]/[12px] font-semibold outline-0 group-data-themed/profile:bg-white/24 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-white/72')} style={{ ...style, width: circle + 2, height: circle + 2 }}>{hidden > 99 ? '>99' : `+${hidden}`}</span>;
            return user && <Tooltip key={user.name} label={user.name}><img className={cn(shape, 'object-cover')} style={style} src={user.avatar} alt="" /></Tooltip>;
          })}
        </span>
      }
      details={
        <>
          <VoiceChannel size={size} channel={channel} serverName={serverName} label={label} private={isPrivate} ageRestricted={ageRestricted} onAction={props.onAction} />
          {label !== 'In a call' && label !== 'In a stage' && <VoiceStatus status={status} onEditStatus={onEditStatus} size={size} />}
        </>
      }
      {...props}
    />
  );
}

export interface UserProfileStreamActivityProps extends ActivityCardProps {
  /** The game that they stream, written as "Streaming Minecraft". */
  game?: string;
  /** The URL of a picture of the stream. Leave it out for a stream that just started. */
  preview?: string;
  /** The voice channel they stream in. */
  channel: string;
  /** The server of the channel. At `sm` and `md` it is only the tooltip of the server icon. */
  serverName: string;
  /** The URL of the server icon, drawn at `sm` and `md`. Without one its initials are drawn. */
  serverIcon?: string;
  /** The people in the channel. Up to three circles are drawn; with more people, the last is a number. */
  users: readonly User[];
  /** Draws a spinner while the preview loads. */
  loading?: boolean;
  /** Why you cannot watch the stream, such as "No permission". It is written over the preview, which then cannot be clicked. */
  disabledReason?: string;
}

export function UserProfileStreamActivity({ game, preview, channel, serverName, serverIcon, users, loading, disabledReason, size = 'sm', ...props }: UserProfileStreamActivityProps) {
  const isLarge = size === 'lg';
  return (
    <ActivityFrame
      size={size}
      label={<><span className="truncate">{game ? `Streaming ${game}` : 'Streaming'}</span><Badge variant="notification">Live</Badge></>}
      visual={
        loading ? <span className={cn('flex items-center justify-center', isLarge ? 'size-[100px] shrink-0' : 'aspect-video w-full')}><Spinner /></span> : <button type="button" aria-label="Watch Stream" aria-disabled={Boolean(disabledReason)} onClick={disabledReason ? undefined : () => props.onAction?.('watch')} className={cn('dc-focus-ring group/preview relative flex cursor-pointer flex-col items-center', (preview || isLarge) && 'justify-center', isLarge ? 'size-[100px] shrink-0' : 'aspect-video w-full', disabledReason && 'cursor-not-allowed')}>
          {preview ? <img className="size-full rounded-[8px] bg-dc-background-base-lowest object-contain" src={preview} alt="" /> : <img className="w-full rounded-[8px]" src={streamStartedImage} alt="" />}
          {!preview && !isLarge && <span className="mt-2 text-[14px]/[18px] font-medium">{disabledReason === 'No permission' ? disabledReason : 'Stream just started. Get in here!'}</span>}
          {!isLarge && <span className="absolute rounded-[8px] bg-dc-opacity-black-60 px-4 py-[7px] text-[14px]/[18px] font-medium text-white opacity-0 transition-opacity duration-170 ease-[ease] group-hover/preview:opacity-100">{disabledReason ?? 'Watch Stream'}</span>}
        </button>
      }
      details={
        isLarge && (
          <>
            <VoiceChannel size={size} channel={channel} serverName={serverName} onAction={props.onAction} />
            <AvatarPile users={users} max={3} size={16} countColor="muted" />
          </>
        )
      }
      footer={
        !isLarge && (
          <>
            <hr className="border-dc-user-profile-border" />
            <div className="flex items-center gap-1 text-[12px]/[16px] text-dc-text-subtle">
              <Tooltip label={serverName}><button type="button" aria-label={serverName} className="dc-focus-ring cursor-pointer rounded-[4px]" onClick={() => props.onAction?.('server')}><ServerIcon name={serverName} src={serverIcon} size={16} className="rounded-[4px]" /></button></Tooltip>
              <Icon name="chevron-small-right" size={12} />
              <span className="flex min-w-0 flex-1 items-center gap-0.5"><Icon name="voice-normal" size={12} className="shrink-0" /><button type="button" className={cn(CARD_LINK, 'truncate')} onClick={() => props.onAction?.('channel')}>{channel}</button></span>
              <AvatarPile users={users} max={3} size={16} countColor="subtle" />
            </div>
          </>
        )
      }
      {...props}
    />
  );
}

export interface UserProfileCommandDetails {
  /** The name without the slash, which is added. */
  readonly name: string;
  /** What the command does. The button of the command shows it in a tooltip. */
  readonly description?: string;
}

export interface UserProfileCommandsProps {
  /** The commands. Each becomes a button. */
  commands: readonly UserProfileCommandDetails[];
  /** Called with the name of the command you click. */
  onSelect?: (command: string) => void;
  /** Classes for the outer box. */
  className?: string;
}

export function UserProfileCommands({ commands, onSelect, className }: UserProfileCommandsProps) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {commands.map(({ name, description }) => {
        const button = <Button variant="secondary" size="sm" key={name} onClick={() => onSelect?.(name)}>{`/${name}`}</Button>;
        return description ? <Tooltip key={name} label={description}>{button}</Tooltip> : button;
      })}
    </div>
  );
}

export interface UserProfileMemberSinceProps {
  /** When they joined Discord, as you want it written, such as "Mar 3, 2021". */
  date: string;
  /** When they joined the server. Adds a second date with the server icon. */
  serverDate?: string;
  /** The tooltip of the server icon. Only used with `serverDate`. */
  serverName?: string;
  /** The URL of the icon before `serverDate`. Without one the initials of the server are drawn. */
  serverIcon?: string;
  /** Classes for the row. */
  className?: string;
}

export function UserProfileMemberSince({ date, serverDate, serverName = '', serverIcon, className }: UserProfileMemberSinceProps) {
  const item = 'flex items-center gap-1';
  return (
    <div className={cn('flex items-center gap-2 text-[14px]/[18px] text-dc-text', className)}>
      <span className={item}>{serverDate && <Tooltip label="Discord"><Icon name="clyde" size={16} className="text-dc-text-subtle" /></Tooltip>}{date}</span>
      {serverDate && (
        <>
          <span className="size-1 rounded-full bg-dc-text-subtle" />
          <span className={item}><Tooltip label={serverName}><ServerIcon name={serverName} src={serverIcon} size={16} className="rounded-[4px]" /></Tooltip>{serverDate}</span>
        </>
      )}
    </div>
  );
}

export interface UserProfileConnectionDetail {
  /** The text, such as "214 Games". */
  readonly label: string;
  /** The URL of a small picture before the text. */
  readonly image?: string;
  /** Draws the text in a pill, such as "Verified". The pill is green for PayPal. */
  readonly tag?: boolean;
}

export interface UserProfileConnection {
  /** The name of their account there. */
  readonly name: string;
  /** The service, such as "Steam". It is the tooltip of the logo. */
  readonly platform: string;
  /** Makes the name a link to their page. Some services, such as PlayStation, have none. */
  readonly href?: string;
  /** The URL of the logo. Discord's own are in `discord/assets/connections`, such as `discord/assets/connections/steam`. */
  readonly image: string;
  /** Rounds the logo, for a connected app. */
  readonly round?: boolean;
  /** When they opened that account, such as "Mar 3, 2021", written after "Member since". */
  readonly memberSince?: string;
  /** Small facts in a row at the bottom, such as "214 Games". Each needs a different text. */
  readonly details?: readonly (string | UserProfileConnectionDetail)[];
}

export interface UserProfileConnectionsProps {
  /** The accounts, below each other. */
  connections: readonly UserProfileConnection[];
  /** Adds the button Add Connection, as on your own profile. */
  onAdd?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

function connectionDetail(detail: string | UserProfileConnectionDetail, platform: string): ReactNode {
  const { label, image, tag }: UserProfileConnectionDetail = typeof detail === 'string' ? { label: detail } : detail;
  return <span key={label} className={cn('mt-1 flex items-center', tag && 'rounded-[12px] px-2 py-px', tag && (platform === 'PayPal' ? 'bg-dc-status-positive-background text-white' : 'bg-dc-background-mod-subtle'))}>{image && <img className="mr-1 size-[18px]" src={image} alt="" />}{label}</span>;
}

export function UserProfileConnections({ connections, onAdd, className }: UserProfileConnectionsProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {connections.map(({ name, platform, href, image, round, memberSince, details = [] }) => {
        const nameLabel = <Tooltip label={name} whenTruncated><span className="truncate">{name}</span></Tooltip>;
        return (
          <div key={`${platform}:${name}`} className="flex gap-2">
            <Tooltip label={platform}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-[8px] border border-dc-border-subtle bg-white">
                <img className={cn('size-[18px]', round && 'rounded-full')} src={image} alt="" />
              </span>
            </Tooltip>
            <div className="flex min-w-0 flex-col justify-center gap-1">
              <div className="text-dc-text">
                <span className="flex min-w-0 items-center gap-0.5 text-[14px]/[18px]">
                  {href ? <a href={href} aria-label={`${platform}, ${name}, Open in Browser`} className="dc-focus-ring flex min-w-0 items-center gap-0.5 rounded-[4px] hover:underline">{nameLabel}<Icon name="link-external-small" size={16} className="shrink-0" /></a> : nameLabel}
                </span>
                {memberSince && <span className="block text-[12px]/[16px]">Member since {memberSince}</span>}
              </div>
              {details.length > 0 && <div className="flex flex-wrap items-center gap-x-2 overflow-hidden text-[10px]/[12px] text-dc-text">{details.map((detail) => connectionDetail(detail, platform))}</div>}
            </div>
          </div>
        );
      })}
      {onAdd && <button type="button" className="dc-focus-ring flex cursor-pointer items-center gap-0.5 self-start rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-muted transition-colors duration-50 ease-in hover:text-dc-interactive-text-hover hover:duration-150 hover:ease-out" onClick={onAdd}><Icon name="plus-small" size={18} />Add Connection</button>}
    </div>
  );
}

export function UserProfileNote({ autoFocus, className, ...props }: ComponentProps<'textarea'>) {
  return <textarea data-discord-autofocus={autoFocus ?? false} aria-label="Note" placeholder="Click to add a note" maxLength={256} rows={1} className={cn('-mx-[7px] -my-[5px] block field-sizing-content cursor-pointer resize-none rounded-[8px] bg-transparent px-[7px] py-[5px] font-dc text-[14px]/[18px] text-dc-text -outline-offset-1 outline-dc-border-strong transition-[background-color] duration-200 placeholder:text-dc-text-muted placeholder:italic not-focus:not-hover:outline-none hover:bg-dc-input-background hover:outline focus:cursor-text focus:bg-dc-input-background focus:-outline-offset-2 focus:outline-2 focus:outline-dc-input-border-active', className)} {...props} />;
}

export interface UserProfileCommandProps extends ComponentProps<'button'> {
  /** The name without the slash, which is added. */
  name: string;
  /** What the command does. */
  description: string;
}

export function UserProfileCommand({ name, description, className, ...props }: UserProfileCommandProps) {
  return (
    <button type="button" className={cn('dc-focus-ring flex w-full cursor-pointer flex-col gap-1 rounded-[12px] bg-dc-background-mod-subtle p-3 text-left font-dc hover:bg-dc-background-mod-normal', className)} {...props}>
      <span className="text-[16px]/[20px] font-semibold text-dc-text-strong">{`/${name}`}</span>
      <span className="text-[14px]/[18px] text-dc-text-subtle">{description}</span>
    </button>
  );
}

export interface UserProfilePermissionProps {
  /** The icon in the circle, such as `chat` for messages and `group` for members. */
  icon: IconName;
  /** What the app can reach. */
  title: string;
  /** What it can do with it. */
  children: ReactNode;
  /** Classes for the row. */
  className?: string;
}

export function UserProfilePermission({ icon, title, children, className }: UserProfilePermissionProps) {
  return (
    <div className={cn('flex items-center gap-5 font-dc', className)}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-dc-background-mod-muted text-dc-text"><Icon name={icon} size={20} /></span>
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="text-[12px]/[16px] font-semibold text-dc-text-strong">{title}</h3>
        <p className="text-[14px]/[18px] text-dc-text">{children}</p>
      </div>
    </div>
  );
}

export interface UserProfileHiddenProps {
  /** The person you blocked or ignored. */
  user: User;
  /** Changes the icon and the words. `ignored` also offers not to ask again. */
  reason: 'blocked' | 'ignored';
  /** Called by the button Yes, show profile, and by Don't show this again. */
  onShow?: () => void;
  /** Called by the button Don't show this again, before `onShow`. Needs `reason` to be `ignored`. */
  onDontShowAgain?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function UserProfileHidden({ user, reason, onShow, onDontShowAgain, className }: UserProfileHiddenProps) {
  function showAlways() {
    onDontShowAgain?.();
    onShow?.();
  }

  return (
    <div className={cn('relative h-full', className)}>
      <img className="size-full object-contain object-top opacity-30 blur-[5px]" src={profilePreviewImage} alt="" />
      <div className="absolute top-1/2 left-1/2 flex w-4/5 -translate-1/2 flex-col items-center gap-4 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="relative">
            <img className="size-14 rounded-full object-cover" src={user.avatar} alt="" />
            <span className="absolute -right-2 -bottom-2 rounded-full bg-dc-background-mod-normal p-1"><Icon name={reason === 'blocked' ? 'deny' : 'eye-slash'} size={24} /></span>
          </span>
          <h2 className="text-[20px]/[24px] font-semibold text-dc-text">Show Profile?</h2>
          <p className="text-[14px]/[18px] font-medium text-dc-text">You {reason} <strong className="font-semibold">{user.name}</strong>, so just making sure. They won't be notified, and will still be {reason}</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Button variant="primary" size="sm" onClick={onShow}>Yes, show profile</Button>
          {reason === 'ignored' && <TextButton size="sm" onClick={showAlways}>Don't show this again</TextButton>}
        </div>
      </div>
    </div>
  );
}

export interface UserProfileHiddenNoticeProps {
  /** Why their profile was hidden. `ignored` also offers to stop ignoring them. */
  reason: UserProfileHiddenProps['reason'];
  /** Called by the link Unignore. */
  onUnignore?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function UserProfileHiddenNotice({ reason, onUnignore, className }: UserProfileHiddenNoticeProps) {
  return (
    <UserProfileCard className={cn('flex items-center gap-2 p-4 text-[14px]/[18px] font-semibold text-dc-text', className)}>
      You {reason} them
      {reason === 'ignored' && <><span>•</span><button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onUnignore}>Unignore</button></>}
    </UserProfileCard>
  );
}

export interface UserProfileGameCollectionProps {
  /** The games. Four are drawn, and the last one shows how many more there are. */
  games: readonly {
    /** The name of the game, read by screen readers. */
    readonly name: string;
    /** The URL of the cover. */
    readonly image: string;
  }[];
  /** The size of the title: `sm` is 12 pixels, `md` is 14 pixels for the sidebar. */
  size?: 'sm' | 'md';
  /** Called when the card is clicked. */
  onClick?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function UserProfileGameCollection({ games, size = 'sm', onClick, className }: UserProfileGameCollectionProps) {
  const hiddenCount = games.length - 4;
  return (
    <UserProfileCard className={cn('flex items-center justify-between hover:bg-dc-user-profile-overlay-background-hover', className)}>
      <button type="button" onClick={onClick} className={cn("dc-focus-ring cursor-pointer rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-strong after:absolute after:inset-0 after:content-['']", size === 'md' && 'text-[14px]/[18px]')}>Game Collection</button>
      <span className="flex gap-1">
        {games.slice(0, 4).map(({ name, image }, index) => (
          <span key={name} className="relative size-6 overflow-hidden rounded-[4px] bg-dc-background-mod-strong group-data-themed/profile:bg-dc-opacity-white-24 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-black-32">
            <img className={cn('size-auto max-h-full max-w-full rounded-[4px]', index === 3 && hiddenCount > 0 && 'opacity-50')} src={image} alt={name} />
            {index === 3 && hiddenCount > 0 && <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-[12px]/[16px] font-medium text-dc-neutral-9">+{hiddenCount}</span>}
          </span>
        ))}
      </span>
    </UserProfileCard>
  );
}

export interface UserProfileWishlistProps {
  /** The things they would like. Three are drawn, and more add the button View All. */
  items: readonly {
    /** The name of the item, read by screen readers. */
    readonly name: string;
    /** The URL of the picture. */
    readonly image: string;
  }[];
  /** Called with the name of the item you click. */
  onSelect?: (name: string) => void;
  /** Called with the name of an item by its Gift button. */
  onGift?: (name: string) => void;
  /** Called by the button View All. */
  onViewAll?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function UserProfileWishlist({ items, onSelect, onGift, onViewAll, className }: UserProfileWishlistProps) {
  if (!items.length) return null;
  return (
    <UserProfileCard className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-[14px]/[18px] font-medium text-dc-text">Wishlist</h2>
        {items.length > 3 && <TextButton variant="secondary" size="xs" className="font-normal" onClick={onViewAll}>View All</TextButton>}
      </div>
      <div className="flex gap-[calc(50%-117px)]">
        {items.slice(0, 3).map(({ name, image }) => (
          <div key={name} className="group/item relative">
            <button type="button" aria-label={`${name}, view details`} onClick={() => onSelect?.(name)} className="dc-focus-ring relative block size-[78px] cursor-pointer overflow-hidden rounded-[8px] bg-dc-background-mod-subtle shadow-[0_0_16px_0_rgb(0_0_0/0.08)] group-data-themed/profile:bg-dc-background-mod-normal after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-dc-border-muted after:content-[''] group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-white-24"><img className="size-full object-contain" src={image} alt="" /></button>
            <Button variant="primary" size="sm" icon="gift" fullWidth className="absolute inset-x-1 bottom-1 w-auto opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100" onClick={() => onGift?.(name)}>Gift</Button>
          </div>
        ))}
      </div>
    </UserProfileCard>
  );
}

export interface UserProfileMessageFieldProps extends ComponentProps<'input'> {
  /** Called with trimmed text on Enter. An uncontrolled field clears after a successful send. */
  onSend?: (message: string) => void;
  /** Called by the button with the face. */
  onEmoji?: () => void;
}

export function UserProfileMessageField({ className, onSend, onEmoji, onKeyDown, ...props }: UserProfileMessageFieldProps) {
  async function sendOnEnter(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== 'Enter' || event.nativeEvent.isComposing || !onSend) return;
    const input = event.currentTarget;
    const draft = input.value;
    if (!draft.trim()) return;
    try {
      await onSend(draft.trim());
      if (props.value === undefined && input.value === draft) input.value = '';
    } catch {
      // Keep the draft when Discord fails to send it.
    }
  }

  return (
    <div className={cn('flex h-[46px] items-center rounded-[8px] border border-dc-input-border bg-dc-input-background pr-3 pl-[15px] font-dc group-data-themed/profile:h-11 group-data-themed/profile:border-0 group-data-themed/profile:bg-dc-opacity-white-12 group-data-themed/profile:group-data-[discord-theme=light]/profile:bg-dc-opacity-black-8', className)}>
      <input className="min-w-0 flex-1 bg-transparent text-[14px]/[18px] text-dc-text outline-none placeholder:text-dc-text-muted" onKeyDown={sendOnEnter} {...props} />
      <EmojiButton onClick={onEmoji} />
    </div>
  );
}
