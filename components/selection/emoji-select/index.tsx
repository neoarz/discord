import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { EMOJI_PICKER_SECTIONS } from '#components/emoji-picker';
import { Icon } from '#components/icon';

export interface EmojiSelectProps extends Omit<ComponentProps<'button'>, 'children' | 'value'> {
  /** The chosen emoji, or the URL of a custom one. Without it, a gray face is shown. */
  emoji?: string;
  /** The text beside the emoji in a `field`, without colons. Without it, the name from the [EmojiPicker](/components/emoji-picker) is used. */
  name?: string;
  /** The accessible name, and the text of an empty `field`. Without it, that is `Add Emoji`, or `Click to select` in a `field`. */
  label?: string;
  /** `button` is a square of 40 pixels. `field` is a wide box that also shows the name. */
  variant?: 'button' | 'field';
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called by the button that removes the emoji. It is shown only in a `field` with an emoji, while you point at it. */
  onRemove?: () => void;
}

/** Shows the chosen emoji. Open the emoji picker yourself in `onClick`. */
export function EmojiSelect({ emoji, name, variant = 'button', label = variant === 'field' ? 'Click to select' : 'Add Emoji', hovered, disabled, onRemove, className, ...props }: EmojiSelectProps) {
  const [face, setFace] = useState(SMILE);
  const pickFace = () => setFace(Math.floor(FACE_COUNT * Math.random()));
  const button = 'cursor-pointer outline-none focus-visible:outline-4 focus-visible:outline-dc-focus-ring disabled:cursor-not-allowed';
  if (variant === 'button') {
    return (
      <button
        type="button"
        aria-label={label}
        data-discord-hovered={hovered || undefined}
        disabled={disabled}
        className={cn(button, 'group/emoji flex size-10 shrink-0 items-center justify-center rounded-[8px] enabled:dc-hover:bg-dc-interactive-background-hover disabled:opacity-50', className)}
        {...props}
        onMouseEnter={(event) => {
          pickFace();
          props.onMouseEnter?.(event);
        }}
      >
        {emoji ? <Emoji value={emoji} className="size-6" /> : <EmptyFace face={face} />}
      </button>
    );
  }
  return (
    <div data-discord-hovered={hovered || undefined} className={cn('group/field relative flex h-10 min-w-[16ch] items-center gap-2 rounded-[8px] border border-dc-input-border bg-dc-input-background px-3 font-dc text-[16px]/[20px]', disabled && 'opacity-50', className)}>
      <button type="button" aria-label={label} disabled={disabled} className={cn(button, 'absolute -inset-px rounded-[8px]')} {...props}>
        {!emoji && <span data-discord-hovered={hovered || undefined} onMouseEnter={pickFace} className="group/emoji absolute top-1/2 left-[13px] -translate-y-1/2"><EmptyFace face={face} /></span>}
      </button>
      {emoji && <Emoji value={emoji} className="pointer-events-none size-[19.25px] shrink-0" />}
      <span className={cn('pointer-events-none min-w-0 flex-1 truncate', emoji ? 'text-dc-text' : 'pl-[26px] text-dc-text-muted')}>{emoji ? `:${name ?? findName(emoji) ?? 'emoji'}:` : label}</span>
      {emoji && onRemove && (
        <button type="button" aria-label="Remove" disabled={disabled} className={cn(button, 'relative rounded-[4px] text-dc-icon-subtle opacity-0 group-dc-hover/field:opacity-100 enabled:hover:text-dc-icon-strong focus-visible:opacity-100')} onClick={(event) => { event.stopPropagation(); onRemove(); }}>
          <Icon name="circle-x" size={16} />
        </button>
      )}
    </div>
  );
}

function findName(emoji: string): string | undefined {
  return EMOJI_PICKER_SECTIONS.flatMap((section) => section.emoji).find(({ value }) => value === emoji)?.name;
}

const FACE = 'absolute inset-0 bg-size-[360px_72px] mask-size-[360px_72px]';
const FACE_COUNT = 77;
const SMILE = 50;

function EmptyFace({ face }: { face: number }) {
  const position = `${-(face % 20) * 18}px ${-Math.floor(face / 20) * 18}px`;
  return (
    <span className="relative block size-[18px] shrink-0 transition-[scale] duration-150 group-dc-hover/emoji:scale-[1.14]">
      <span className={cn(FACE, "bg-(image:--dc-image-emoji-button) opacity-0 group-dc-hover/emoji:opacity-100")} style={{ backgroundPosition: position }} />
      <span className={cn(FACE, "bg-dc-interactive-text mask-(image:--dc-image-emoji-button-mask) group-dc-hover/emoji:opacity-0")} style={{ maskPosition: position }} />
    </span>
  );
}
