import { cn } from '#utils';
import { Avatar, useAvatarColor, type User } from '#components/avatar';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { CallTileFrame, type CallTileFrameProps, type CallTileGame } from './call-tile-frame';
import { CallTileHelpLink, CallTileMessage, CallTileName } from './call-tile-parts';
import cameraFailedImage from '#assets/camera-failed.svg';

export { CallTileActivity, type CallTileActivityProps } from './call-tile-activity';
export { CallTileLiveBadge, CallTileStream, type CallTileLiveBadgeProps, type CallTileStreamProps } from './call-tile-stream';

const PLATFORM_ICONS = { mobile: 'mobile-phone', xbox: 'xbox-neutral', playstation: 'playstation-neutral', quest: 'vr-headset' } as const;
const CONNECTIONS = {
  bad: 'User may be having trouble connecting to the call.',
  lost: 'Discord is having trouble connecting to the call.',
} as const;

const TILE_COLOR = '#121214';

export interface CallTileProps extends CallTileFrameProps {
  /** The person is the main tile of the call. Draws a camera or phone over this copy. */
  selected?: boolean;
  /** The person. The name stands in the corner and the avatar in the middle. */
  user: User;
  /** The URL of a picture of what the camera shows. It takes the place of the avatar, unless `selected`, `blocked`, `ignored` or `unstable` is set. */
  image?: string;
  /** Any CSS color behind the avatar. Without one, it is the main color of the picture, as in Discord. */
  color?: string;
  /** Draws a green ring inside the edge. */
  speaking?: boolean;
  /** Draws a crossed out microphone before the name. */
  muted?: boolean;
  /** Draws crossed out headphones before the name. */
  deafened?: boolean;
  /** Muted by a moderator, or by you. Draws the microphone with a deny sign. */
  serverMuted?: boolean;
  /** Deafened by a moderator. Draws the headphones with a deny sign. */
  serverDeafened?: boolean;
  /** You do not hear their sounds from the soundboard. Draws the soundboard with a deny sign. */
  soundboardMuted?: boolean;
  /** Being called and not here yet. The tile is faded, with a ring that pulses. */
  ringing?: boolean;
  /** They play a sound from the soundboard. The ring is blurple in place of green. */
  playingSound?: boolean;
  /** You blocked them. Hides the camera, fades the avatar and draws a red sign before the name. */
  blocked?: boolean;
  /** You ignore them. Hides the camera, fades the avatar and draws a crossed out eye before the name. */
  ignored?: boolean;
  /** Writes "(Guest)" after the name. */
  guest?: boolean;
  /** The device they joined from, as an icon before the name. `quest` is a VR headset. */
  platform?: keyof typeof PLATFORM_ICONS;
  /** The camera stopped because the connection is unstable. Shows the avatar with a notice in the corner, or only its icon with `icon`. */
  unstable?: boolean | 'icon';
  /** The connection is not good. `bad` draws a yellow sign in the corner for a person who has trouble, and `lost` a signal when it is yours. */
  connection?: keyof typeof CONNECTIONS;
  /** The number of an error. Says "Failed to start camera" in place of the picture, unless `selected` is set. */
  cameraError?: number;
  /** Called by the button "Try again", shown with `cameraError`. */
  onRetryCamera?: () => void;
  /** You compared the codes of this person. Draws a shield after the name. */
  verified?: boolean;
  /** The game they play, as a button beside the name. A tile with the size `sm` shows only its icon. */
  game?: CallTileGame;
  /** Called by the gift button. It is shown while you point at the tile, and only when this is set. */
  onGift?: () => void;
}

export function CallTile({ user, image, selected, color, speaking, muted, deafened, serverMuted, serverDeafened, soundboardMuted, ringing, playingSound, blocked, ignored, guest, platform, unstable, connection, cameraError, onRetryCamera, game, onGift, size = 'md', className, ...props }: CallTileProps) {
  const icons = [
    { icon: 'headphones-deny', shown: serverDeafened },
    { icon: 'microphone-deny', shown: serverMuted },
    { icon: 'headphones-slash', shown: deafened },
    { icon: 'microphone-slash', shown: muted },
    { icon: 'soundboard-deny', shown: soundboardMuted },
  ] as const satisfies readonly { icon: IconName; shown?: boolean }[];
  const showsAvatar = !image || selected || blocked || ignored || Boolean(unstable);
  const picture = useAvatarColor(user.avatar, showsAvatar && !color);
  const failed = cameraError !== undefined && !selected;
  const showsNotice = !props.idle && unstable !== 'icon';
  const icon = icons.find(({ shown }) => shown)?.icon;
  return (
    <CallTileFrame
      aria-label={`Call tile, ${user.name}`}
      size={size}
      selectedIcon={selected ? (image || cameraError !== undefined ? 'video' : 'phone') : undefined}
      className={cn(ringing && 'opacity-30 after:pointer-events-none after:absolute after:-inset-[3px] after:rounded-[12px] after:border-[3px] after:border-dc-interactive-text-active motion-safe:after:animate-dc-outgoing-call', className)}
      title={(
        <>
          {icon && <Icon name={icon} size={16} className="shrink-0" />}
          {blocked && <span className="rounded-full bg-white p-0.5"><Icon name="deny" size={12} className="text-dc-red-400" /></span>}
          {ignored && <Icon name="eye-slash" size={12} className="m-0.5 shrink-0 text-dc-interactive-icon" />}
          {!props.idle && platform && <Icon name={PLATFORM_ICONS[platform]} size={16} className="shrink-0" />}
          {!props.idle && <CallTileName user={user}>{guest && ' (Guest)'}</CallTileName>}
        </>
      )}
      game={game}
      onGift={onGift}
      speaking={speaking}
      playingSound={playingSound}
      corner={connection && (
        <Tooltip label={CONNECTIONS[connection]} side="bottom">
          {connection === 'bad'
            ? <Icon name="circle-error" size={24} className="text-dc-yellow-300" />
            : <span className="rounded-full bg-dc-control-overlay-secondary-background p-1.5"><Icon name="connection-unknown" size={20} className="text-dc-icon-feedback-warning" /></span>}
        </Tooltip>
      )}
      center={failed && (
        <CallTileMessage image={cameraFailedImage} title="Failed to start camera" errorCode={cameraError} action="Try again" onAction={onRetryCamera}>
          Having issues with video calls? <CallTileHelpLink article="360045138471">Let us try to help.</CallTileHelpLink>
        </CallTileMessage>
      )}
      {...props}
    >
      {!failed && (!showsAvatar ? <img src={image} alt="" className="size-full object-contain" /> : (
        <span data-discord-pending={picture.isPending || undefined} className={cn('flex size-full items-center justify-center', (blocked || ignored) && 'opacity-50')} style={{ background: color ?? picture.color ?? TILE_COLOR }}>
          <Avatar src={user.avatar} size={80} className="@max-[124px]:size-10!" decoration={user.decoration} />
        </span>
      ))}
      {unstable && (
        <span className={cn('absolute flex max-w-full items-center gap-1 bg-dc-control-overlay-secondary-background text-[14px]/[18px] text-dc-control-overlay-secondary-text', size === 'sm' ? 'top-1 left-1' : 'top-3 left-3', showsNotice ? 'rounded-[8px] pr-3' : 'ml-2 rounded-full @max-[195px]:ml-1')}>
          <Icon name="video-slash" size={20} className={cn('box-content shrink-0 p-1.5 @max-[195px]:size-4 @max-[195px]:p-1', showsNotice && 'ml-2 @max-[195px]:ml-1')} />
          {showsNotice && <span className="truncate text-dc-text">Unstable internet connection</span>}
        </span>
      )}
    </CallTileFrame>
  );
}

