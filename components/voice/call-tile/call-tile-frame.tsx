import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const HOVER_CONTROL = 'pointer-events-auto hidden group-focus-within/tile:flex group-dc-hover/tile:flex';
const PRESSED_BORDER = 'enabled:active:border-dc-togglebutton-border-active';

type Size = 'sm' | 'md';

export interface CallTileFrameProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** `sm` has smaller text and margins, for a tile up to 220 pixels wide. */
  size?: Size;
  /** Draws it as if the pointer is over it, with its buttons shown, for screenshots. */
  hovered?: boolean;
  /** Fades out the name and controls after the call has been idle. */
  idle?: boolean;
  /** Called by the button with three dots, shown while you point at the tile. */
  onOptions?: () => void;
}

export interface CallTileGame {
  /** The name of the game. */
  readonly name: string;
  /** The URL of a small square picture. */
  readonly iconUrl: string;
  /** Called when you click the game. */
  readonly onClick?: () => void;
}

interface CallTileFrameOwnProps extends Omit<CallTileFrameProps, 'title'> {
  title?: ReactNode;
  selectedIcon?: IconName;
  verified?: boolean;
  game?: CallTileGame;
  onGift?: () => void;
  playingSound?: boolean;
  muted?: boolean;
  onToggleMute?: () => void;
  corner?: ReactNode;
  center?: ReactNode;
  speaking?: boolean;
  children: ReactNode;
}

export function tileAction(run?: () => void) {
  return (event: MouseEvent) => {
    event.stopPropagation();
    run?.();
  };
}

export function CallTileFrame({ size, title, idle, selectedIcon, verified, corner, speaking, playingSound, game, onGift, muted, onToggleMute, center, hovered, onOptions, className, children, ...props }: CallTileFrameOwnProps) {
  const isSmall = size === 'sm';
  return (
    <div data-discord-theme="onyx" data-discord-hovered={hovered || undefined} className={cn('group/tile @container relative aspect-video w-full min-w-0 font-dc', className)}>
      <button type="button" className={cn('dc-focus-ring relative block size-full overflow-hidden rounded-[8px] bg-dc-primary-700', idle ? 'cursor-inherit' : 'cursor-pointer')} {...props}>
        {children}
        <span className={cn('pointer-events-none absolute inset-0 rounded-[8px] transition-shadow duration-100 ease-out', playingSound ? 'shadow-[inset_0_0_0_2px_var(--dc-brand-500),inset_0_0_0_3px_black]' : speaking && 'shadow-[inset_0_0_0_2px_var(--dc-status-speaking),inset_0_0_0_3px_var(--dc-background-base-lower)]')} />
      </button>
      {corner && <span className="absolute top-2 right-2 flex items-center gap-2">{corner}</span>}
      {center}
      {selectedIcon && <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[8px] bg-dc-opacity-black-60"><Icon name={selectedIcon} size={32} className="text-white" /></span>}
      {title && <span className={cn('pointer-events-none absolute flex items-end justify-between gap-1 [@container(width<=124px)]:hidden', isSmall ? 'inset-x-1 bottom-1' : 'inset-x-3 bottom-3')}>
        <span className={cn('flex min-w-0', isSmall ? 'mr-1 gap-1' : 'mr-2 gap-2')}>
          <span className={cn('flex h-8 min-w-0 items-center empty:hidden gap-1 rounded-[8px] bg-dc-control-overlay-secondary-background px-2 text-dc-control-overlay-secondary-text', isSmall ? 'text-[14px]/[18px]' : 'text-[16px]/[20px]')}>
            {title}
            {verified && <Tooltip label="Code Verified"><Icon name="shield-lock" size={16} role="img" aria-hidden={undefined} aria-label="End-to-end encryption verified" className="pointer-events-auto ml-1 shrink-0 text-dc-text-strong" /></Tooltip>}
          </span>
          {game && !idle && (
            <Tooltip label="View Game Profile">
              <button type="button" aria-label="View Game Profile" className={cn('dc-focus-ring pointer-events-auto flex h-8 min-w-8 flex-1 cursor-pointer items-center gap-1 rounded-[8px] bg-dc-control-overlay-secondary-background text-[14px]/[18px] text-dc-control-overlay-secondary-text hover:bg-dc-control-overlay-secondary-background-hover [@container(width<=160px)]:hidden', isSmall ? 'px-1.5' : 'px-2')} onClick={tileAction(game.onClick)}>
                <img src={game.iconUrl} alt="" className="size-5 shrink-0 rounded-[4px] -outline-offset-1 outline outline-dc-border-subtle" />
                {!isSmall && <span className="truncate text-dc-text">{game.name}</span>}
              </button>
            </Tooltip>
          )}
        </span>
        <span inert={idle} className={cn('flex gap-1 transition-opacity duration-200 ease-in-out', idle && 'opacity-0')}>
          {onGift && <Button variant="overlay-secondary" size="sm" icon="gift" label="Send a Gift" className={cn(HOVER_CONTROL, '[@container(width<=160px)]:hidden!')} onClick={tileAction(onGift)} />}
          <Button variant="overlay-secondary" size="sm" icon="more-horizontal" label="Options" className={cn(HOVER_CONTROL, PRESSED_BORDER)} onClick={tileAction(onOptions)} />
          {onToggleMute && (muted || !isSmall) && <Button variant="overlay-secondary" size="sm" icon={muted ? 'voice-x' : 'voice-normal'} aria-pressed={muted} label={muted ? 'Unmute' : 'Mute'} className={cn(PRESSED_BORDER, muted ? 'pointer-events-auto border-dc-togglebutton-border-selected bg-dc-togglebutton-background-selected enabled:hover:border-dc-control-overlay-secondary-border-hover enabled:hover:bg-dc-togglebutton-background-selected-hover' : HOVER_CONTROL)} onClick={tileAction(onToggleMute)} />}
        </span>
      </span>}
    </div>
  );
}
