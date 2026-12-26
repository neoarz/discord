import type { ComponentProps, CSSProperties } from 'react';
import { cn, setFocusRing } from '#utils';

const VARIANTS = {
  primary: 'text-dc-text-brand',
  secondary: 'text-dc-text-strong',
  danger: 'text-dc-text-feedback-critical',
  'always-white': 'text-white',
} as const;

const SIZES = { xs: 'text-[12px]/[16px]', sm: 'text-[14px]/[18px]', md: 'text-[16px]/[20px]' } as const;

export interface TextButtonProps extends ComponentProps<'button'> {
  /** The text color. `always-white` stays white in every theme, for text on a color or picture. */
  variant?: keyof typeof VARIANTS;
  /** The text size: 12, 14 or 16 pixels. */
  size?: keyof typeof SIZES;
  /** How many lines the text can have before it is cut off. */
  lines?: number;
  /** Draws the line under the text as if the pointer is over it. A disabled button never has it. */
  hovered?: boolean;
}

/** A button that is only text. It is underlined under the pointer, and always inside an element with the class `decorate-links`, Discord's setting for that. */
export function TextButton({ variant = 'primary', size = 'md', lines = 1, hovered, className, children, onFocus, ...props }: TextButtonProps) {
  return (
    <button
      type="button"
      onFocus={(event) => {
        setFocusRing(event.currentTarget);
        onFocus?.(event);
      }}
      data-discord-hovered={hovered || undefined}
      className={cn('dc-focus-ring inline-flex w-fit max-w-full shrink-0 cursor-pointer rounded-[4px] text-left font-dc font-medium enabled:hover:underline enabled:data-discord-hovered:underline disabled:cursor-not-allowed disabled:opacity-50', VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      <span className={cn('in-[.decorate-links]:underline', lines > 1 ? 'line-clamp-(--lines)' : 'truncate')} style={lines > 1 ? { '--lines': lines } as CSSProperties : undefined}>{children}</span>
    </button>
  );
}
