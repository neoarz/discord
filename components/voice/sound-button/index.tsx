import type { ComponentProps } from 'react';
import { cn, isImageUrl } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface SoundButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The name on the button, up to two lines. It is also the tooltip. */
  name: string;
  /** An emoji before the name, or the URL of a custom one. */
  emoji?: string;
  /** Everyone hears it right now. Draws a blurple border. */
  playing?: boolean;
  /** You need Nitro to use the sound. Covers it with a lock, or only while you point at it with `hover`. It can still be clicked. */
  locked?: boolean | 'hover';
  /** The server lost the boost level this sound needs. Covers it with a lock, says so in the tooltip and cannot be clicked. */
  unavailable?: boolean;
  /** The sound was just added. A light moves over it twice. */
  fresh?: boolean;
  /** A click adds the sound to a gift. Shows "Add" in place of the play icon. */
  add?: boolean;
  /** Fills the star in gold. */
  favorite?: boolean;
  /** Draws it as if the pointer is over it, with its buttons shown, for screenshots. */
  hovered?: boolean;
  /** Called by the button on the left, which plays the sound only for you. */
  onPreview?: () => void;
  /** Called by the star on the right. */
  onFavorite?: () => void;
}

const FILL = 'absolute inset-0';
const OVERLAY = 'pointer-events-none opacity-0 transition-opacity duration-200 group-focus-within/sound:opacity-100 group-dc-hover/sound:opacity-100';

export function SoundButton({ name, emoji, playing, locked, unavailable, fresh, add, disabled, favorite, hovered, onPreview, onFavorite, className, ...props }: SoundButtonProps) {
  const soundName = emoji && /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u.test(emoji) && !isImageUrl(emoji) ? `${emoji} ${name}` : name;
  const action = add ? `Add ${soundName}` : `Play ${soundName}`;
  const showLock = locked === true || unavailable;
  const shade = <span className={cn(FILL, 'bg-dc-background-surface-highest opacity-80')} />;
  return (
    <div data-discord-hovered={hovered || undefined} className={cn('group/sound relative h-10 w-[148px] rounded-[8px] bg-dc-background-base-lower font-dc', className)}>
      <Tooltip label={unavailable ? 'Requires higher Server Boost Level' : name} delay={unavailable ? 0 : 500}>
        <button
          type="button"
          aria-label={fresh ? `${action}, new` : action}
          disabled={disabled || unavailable}
          className={cn(
            'dc-focus-ring relative flex size-full cursor-pointer items-center justify-center overflow-hidden rounded-[8px] border border-transparent bg-dc-background-mod-subtle motion-safe:active:not-focus-within:translate-y-0.5 disabled:cursor-default',
            fresh && 'bg-dc-background-mod-normal',
            playing ? 'border-dc-brand-500' : 'group-dc-hover/sound:border-dc-border-subtle',
          )}
          {...props}
        >
          <span className="flex flex-1 items-center justify-center gap-2 overflow-hidden p-2">
            {emoji && <Emoji value={emoji} className="size-5 shrink-0" />}
            <span className={cn('line-clamp-2 text-[12px]/[16px] font-medium break-words text-dc-text-strong', disabled && 'text-dc-text-muted', emoji && 'text-start')}>{name}</span>
          </span>
          {fresh && <span className={cn(FILL, 'pointer-events-none -translate-x-full bg-[linear-gradient(110deg,transparent_30%,var(--dc-background-mod-strong)_50%,transparent_70%)] motion-safe:translate-x-0 motion-safe:animate-[dc-new-sound_1.5s_ease-in-out_2_forwards]')} />}
          <span className={cn(FILL, 'flex items-center justify-center text-dc-interactive-text-active', !showLock && OVERLAY)}>
            {shade}
            {add
              ? <span className="relative flex items-center gap-1 pr-1 text-[12px]/[16px] font-medium text-dc-text-strong"><Icon name="plus-small" size={18} className="text-dc-text-muted" />Add</span>
              : <Icon name={locked || unavailable ? 'lock' : 'play'} size={20} className="relative" />}
          </span>
        </button>
      </Tooltip>
      <span className={cn(FILL, OVERLAY, 'flex items-center justify-between px-[9px]')}>
        <SoundButtonAction icon="waveform" label={`Preview ${soundName}`} onClick={onPreview} />
        <SoundButtonAction icon={favorite ? 'star' : 'star-outline'} label={`${favorite ? 'Unfavorite' : 'Favorite'} ${soundName}`} className={favorite ? 'text-dc-platform-gold' : undefined} onClick={onFavorite} />
      </span>
    </div>
  );
}

function SoundButtonAction({ icon, label, className, onClick }: { icon: IconName; label: string; className?: string; onClick?: () => void }) {
  return (
    <Tooltip label={label}>
      <button type="button" aria-label={label} className={cn('dc-focus-ring pointer-events-auto flex cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover', className)} onClick={(event) => {
        event.stopPropagation();
        event.currentTarget.blur();
        onClick?.();
      }}>
        <Icon name={icon} size={16} />
      </button>
    </Tooltip>
  );
}
