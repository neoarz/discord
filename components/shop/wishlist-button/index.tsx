import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip, TooltipContent } from '#components/tooltip';

const SIZES = {
  xs: { box: 'size-6 rounded-[6px]', icon: 12 },
  sm: { box: 'size-8', icon: 16 },
  md: { box: 'size-10', icon: 20 },
} as const;

const VARIANTS = {
  overlay: 'border-dc-border-muted bg-dc-control-overlay-secondary-background text-white backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-overlay-secondary-background-hover not-aria-disabled:active:bg-dc-control-overlay-secondary-background-active',
  card:
    'border-dc-border-muted bg-dc-control-overlay-secondary-background text-dc-icon-strong backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-overlay-secondary-background-hover not-aria-disabled:active:bg-dc-control-overlay-secondary-background-active dc-light:border-dc-border-subtle dc-light:bg-dc-primary-100/66 dc-light:not-aria-disabled:hover:bg-dc-primary-100 dc-light:not-aria-disabled:active:bg-dc-primary-100/52',
  secondary: 'border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-icon-strong backdrop-blur-[10px] not-aria-disabled:hover:bg-dc-control-secondary-background-hover not-aria-disabled:active:bg-dc-control-secondary-background-active',
} as const;

export interface WishlistButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'onChange'> {
  /** Fills the heart, when you keep this yourself. Change it in `onChange`. */
  selected?: boolean;
  /** Starts with the heart filled. A click fills or empties it. */
  defaultSelected?: boolean;
  /** Called by a click, with `true` when the heart is filled now. */
  onChange?: (selected: boolean) => void;
  /** Shows a longer tooltip that explains the wishlist, until the heart is filled. */
  firstTime?: boolean;
  /** Its width and height: 24, 32 or 40 pixels. */
  size?: keyof typeof SIZES;
  /** The background. `card` and `overlay` go on top of a picture, and `overlay` looks the same in a light theme. `secondary` is for the page itself. */
  variant?: keyof typeof VARIANTS;
}

export function WishlistButton({ selected, defaultSelected = false, onChange, firstTime, size = 'md', variant = 'card', disabled, className, onClick, ...props }: WishlistButtonProps) {
  const [ownSelected, setOwnSelected] = useState(defaultSelected);
  const isSelected = selected ?? ownSelected;
  const [isAnimating, setIsAnimating] = useState(false);
  const label = isSelected ? 'Remove from Wishlist' : 'Add to Wishlist';
  const isFilled = isSelected && !isAnimating;
  const { box, icon } = SIZES[size];
  return (
    <Tooltip label={disabled ? 'This item cannot be added to Wishlists at this time' : firstTime && !isSelected ? <TooltipContent title="Like what you see?">Add to Wishlist with one tap</TooltipContent> : label}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={isSelected}
        aria-disabled={disabled}
        className={cn('group/wishlist flex shrink-0 cursor-pointer items-center justify-center rounded-[8px] border dc-focus-ring transition-[background-color,opacity] duration-[50ms,150ms] ease-[ease-in,ease] hover:duration-150 hover:ease-out', VARIANTS[variant], box, disabled && 'cursor-not-allowed brightness-110', className)}
        onClick={(event) => {
          event.stopPropagation();
          if (disabled || props['aria-busy'] === true || props['aria-busy'] === 'true') return;
          setOwnSelected(!isSelected);
          setIsAnimating(!isSelected && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
          onChange?.(!isSelected);
          onClick?.(event);
        }}
        {...props}
      >
        <span className="relative flex">
          <Icon
            name={isFilled ? 'heart' : 'heart-outline'}
            size={icon}
            className={cn(
              isFilled && 'text-[#ec1060]',
              !isSelected && !disabled && 'motion-safe:group-hover/wishlist:animate-[dc-wishlist-pulse_1.25s_cubic-bezier(.23,0,.58,1)_infinite] motion-safe:group-focus-visible/wishlist:animate-[dc-wishlist-pulse_1.25s_cubic-bezier(.23,0,.58,1)_infinite]',
              disabled && 'text-dc-icon-subtle opacity-50',
            )}
          />
          {!isSelected && !disabled && <Icon name="heart" size={icon} className="pointer-events-none absolute inset-0 scale-0 text-white motion-safe:group-active/wishlist:scale-25 motion-safe:group-active/wishlist:transition-transform motion-safe:group-active/wishlist:delay-50 motion-safe:group-active/wishlist:duration-100 motion-safe:group-active/wishlist:ease-[cubic-bezier(.67,0,.26,1)]" />}
          {isAnimating && <Icon name="heart" size={icon} className="absolute inset-0 animate-[dc-wishlist-click_.4s_cubic-bezier(.67,0,.26,1)_forwards]" onAnimationEnd={() => setIsAnimating(false)} />}
        </span>
      </button>
    </Tooltip>
  );
}
