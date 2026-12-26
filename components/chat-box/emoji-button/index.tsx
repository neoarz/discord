import { useState, type ComponentProps, type CSSProperties } from 'react';
import { cn } from '#utils';

const FACE_COUNT = 77;
const FACES_IN_ROW = 20;
const SMILE = 50;
const SIZE = 18;

function facePosition(face: number): CSSProperties {
  const position = `${-(face % FACES_IN_ROW) * SIZE}px ${-Math.floor(face / FACES_IN_ROW) * SIZE}px`;
  return { backgroundPosition: position, maskPosition: position };
}

const FACE_CLASS = 'absolute inset-0 bg-size-[360px_72px] mask-size-[360px_72px]';

export interface EmojiButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The accessible name. It has no tooltip. */
  label?: string;
  /** Keeps the face large and in color while its picker is open. */
  open?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** The face shown at first, from 0 to 76. Each time you point at the button it changes to a random one, unless it is `open`. */
  face?: number;
}

export function EmojiButton({ label = 'Select emoji', open, hovered, face: firstFace = SMILE, className, onMouseEnter, ...props }: EmojiButtonProps) {
  const [face, setFace] = useState(firstFace);
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      aria-expanded={open}
      data-discord-hovered={hovered || undefined}
      className={cn('dc-focus-ring group/emoji flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-interactive-text transition-colors duration-200 dc-hover:bg-dc-interactive-background-selected', className)}
      onMouseEnter={(event) => {
        if (!open) setFace(Math.floor(FACE_COUNT * Math.random()));
        onMouseEnter?.(event);
      }}
      {...props}
    >
      <span className="relative block size-[18px] transition-[scale] duration-150 group-dc-hover/emoji:scale-[1.14] group-aria-expanded/emoji:scale-[1.14]">
        <span className={cn(FACE_CLASS, "bg-(image:--dc-image-emoji-button) opacity-0 group-dc-hover/emoji:opacity-100 group-aria-expanded/emoji:opacity-100")} style={facePosition(face)} />
        <span className={cn(FACE_CLASS, "bg-current mask-(image:--dc-image-emoji-button-mask) group-dc-hover/emoji:opacity-0 group-aria-expanded/emoji:opacity-0")} style={facePosition(face)} />
      </span>
    </button>
  );
}
