import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { VideoPlayer, type VideoPlayerProps } from '#components/video-player';

export interface ClipProps extends Omit<VideoPlayerProps, 'children' | 'clip'>, ClipHeaderProps {}

export function Clip({ title, gameName, gameIcon, date, users, onGameOpen, onUserOpen, className, ...props }: ClipProps) {
  return (
    <VideoPlayer width={550} height={309} className={cn('max-w-[min(100%,660px)] [&>img]:bg-black', className)} clip {...props}>
      <ClipHeader {...{ title, gameName, gameIcon, date, users, onGameOpen, onUserOpen }} className="absolute inset-x-0 top-0 z-1 rounded-[3px]" />
    </VideoPlayer>
  );
}

export interface ClipHeaderProps {
  /** The name of the clip. An empty one is written as Untitled. */
  title?: string;
  /** The game or app, under the title. */
  gameName?: string;
  /** The URL of the small picture before `gameName`. It needs `gameName`. */
  gameIcon?: string;
  /** The time after the game, as you want it written, such as `Yesterday at 8:02 PM`. */
  date?: string;
  /** The people in the clip. The first four are drawn, the rest are a number. */
  users?: readonly User[];
  /** Called when the game is clicked. Without it, the game is not a button. */
  onGameOpen?: () => void;
  /** Called by the faces, and by the number after them without a person. */
  onUserOpen?: (user?: User) => void;
  /** Classes for the outer box. */
  className?: string;
}

const MOST_AVATARS = 4;
const FADE_CLASS = 'transition-opacity duration-200 ease-[ease] group-data-discord-hidden/video:opacity-0';

export function ClipHeader({ title, gameName, gameIcon, date, users = [], onGameOpen, onUserOpen, className }: ClipHeaderProps) {
  const hiddenCount = users.length - MOST_AVATARS;
  const overflowLabel = `${hiddenCount} more ${hiddenCount === 1 ? 'participant' : 'participants'}`;
  const game = (
    <>
      {gameIcon && <img className="size-4 shrink-0 rounded-[4px] object-cover" src={gameIcon} alt="" />}
      <span className="truncate">{gameName}</span>
    </>
  );
  return (
    <div data-discord-theme="onyx" className={cn('relative flex items-start justify-between gap-3 overflow-hidden p-3 pb-[30px] text-white select-none isolate', className)}>
      <span className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,#070709,#070709cc_30%,transparent)] transition-opacity duration-200 ease-[ease] group-data-discord-hidden/video:opacity-50" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-1 text-[16px]/[20px] font-semibold">
          <Tooltip label="Clips is an experimental feature and isn't currently available everywhere on Discord."><Icon name="clips" size={16} className="shrink-0" /></Tooltip>
          <span className={cn('truncate', FADE_CLASS)}>{title || 'Untitled'}</span>
        </span>
        {(gameName || date) && (
          <span className={cn('flex min-w-0 items-center gap-1 text-[14px]/[18px] opacity-70', FADE_CLASS)}>
            {gameName && (onGameOpen ? <button type="button" className="dc-focus-ring flex min-w-0 cursor-pointer items-center gap-1 rounded-[4px] hover:underline" onClick={onGameOpen}>{game}</button> : game)}
            {gameName && date && <span>·</span>}
            {date && <span className="shrink-0">{date}</span>}
          </span>
        )}
      </div>
      {users.length > 0 && (
        <span role="group" aria-label="Participants" className="flex shrink-0 items-center">
          {users.slice(0, MOST_AVATARS).map((user, index) => (
            <Tooltip key={index} label={user.name}><button type="button" className={cn('dc-focus-ring cursor-pointer rounded-full', index < users.length - 1 && '-mr-1.5')} onClick={() => onUserOpen?.(user)}><img className="size-6 rounded-full object-cover" src={user.avatar} alt={user.name} /></button></Tooltip>
          ))}
          {hiddenCount > 0 && (
            <Tooltip label={overflowLabel}>
              <button type="button" aria-label={overflowLabel} className="dc-focus-ring ml-2 flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-[16px] bg-dc-background-base-lowest px-2 text-[12px]/[16px] font-medium text-dc-interactive-text" onClick={() => onUserOpen?.()}>+{hiddenCount}</button>
            </Tooltip>
          )}
        </span>
      )}
    </div>
  );
}
