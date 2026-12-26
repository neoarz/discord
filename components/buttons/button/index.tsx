import type { ComponentProps, MouseEvent } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn, setFocusRing } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { Spinner } from '#components/spinner';
import { Tooltip } from '#components/tooltip';

export const buttonVariants = cva(
  'relative inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center rounded-[8px] border dc-focus-ring font-dc font-medium transition-colors duration-50 ease-in select-none hover:duration-150 hover:ease-out disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'border-dc-control-primary-border bg-dc-control-primary-background text-dc-control-primary-text enabled:hover:bg-dc-control-primary-background-hover enabled:active:bg-dc-control-primary-background-active',
        secondary: 'border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-control-secondary-text enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active',
        success: 'border-dc-control-connected-border bg-dc-control-connected-background text-dc-control-connected-text enabled:hover:bg-dc-control-connected-background-hover enabled:active:bg-dc-control-connected-background-active',
        danger: 'border-dc-control-critical-primary-border bg-dc-control-critical-primary-background text-dc-control-critical-primary-text enabled:hover:bg-dc-control-critical-primary-background-hover enabled:active:bg-dc-control-critical-primary-background-active',
        'danger-secondary': 'border-dc-control-critical-secondary-border bg-dc-control-critical-secondary-background text-dc-control-critical-secondary-text enabled:hover:bg-dc-control-critical-secondary-background-hover enabled:active:bg-dc-control-critical-secondary-background-active',
        'overlay-primary': 'border-dc-control-overlay-primary-border bg-dc-control-overlay-primary-background text-dc-control-overlay-primary-text enabled:hover:bg-dc-control-overlay-primary-background-hover enabled:active:bg-dc-control-overlay-primary-background-active',
        'overlay-secondary': 'border-dc-control-overlay-secondary-border bg-dc-control-overlay-secondary-background text-dc-control-overlay-secondary-text enabled:hover:bg-dc-control-overlay-secondary-background-hover enabled:active:bg-dc-control-overlay-secondary-background-active',
        expressive: [
          'isolate border-transparent text-dc-control-expressive-text',
          'after:absolute after:-inset-px after:-z-1 after:rounded-[8px] after:bg-dc-control-expressive-background after:transition-[background-color,inset] after:duration-150 enabled:hover:after:bg-dc-control-expressive-background-hover enabled:active:after:inset-0 enabled:active:after:bg-dc-control-expressive-background-active',
          'enabled:before:absolute enabled:before:-inset-1 enabled:before:-z-2 enabled:before:rounded-[8px] enabled:before:bg-linear-to-r enabled:before:from-dc-premium-perk-blue enabled:before:via-dc-premium-perk-purple enabled:before:to-dc-premium-perk-pink enabled:before:blur-[10px]',
        ],
        'color-mix': [
          'border-transparent text-dc-icon-strong enabled:hover:text-dc-control-icon-only-icon-hover',
          'before:absolute before:-inset-px before:rounded-[inherit] before:border before:border-transparent before:mix-blend-plus-lighter before:transition-colors before:duration-50 before:ease-in enabled:hover:before:border-dc-border-subtle enabled:hover:before:bg-dc-control-icon-only-background-hover enabled:hover:before:duration-150 enabled:hover:before:ease-out enabled:active:before:bg-dc-control-icon-only-background-active dc-light:before:mix-blend-difference',
        ],
        link: 'border-dc-control-secondary-border bg-dc-control-secondary-background text-dc-control-secondary-text enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active',
      },
      size: {
        xs: 'h-6 min-w-15 rounded-[4px] px-[7px] text-[12px]/[16px]',
        sm: 'h-8 min-w-15 px-[11px] text-[14px]/[18px]',
        md: 'h-10 min-w-25 px-[15px] text-[16px]/[20px]',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

const ICON_ONLY = {
  shape: { xs: 'w-6', sm: 'w-8', md: 'w-10' },
  look: 'border-transparent bg-transparent text-dc-control-icon-only-icon enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:hover:text-dc-control-icon-only-icon-hover enabled:active:bg-dc-control-icon-only-background-active',
} as const;

const ICON_SIZES = { xs: 12, sm: 16, md: 20 } as const;
/** Discord's button keeps its height when it shares the room of a column. */
const FULL_WIDTH = { xs: 'max-h-6 min-h-6', sm: 'max-h-8 min-h-8', md: 'max-h-10 min-h-10' } as const;
const SPINNER_SCALES = { xs: 'scale-75', sm: 'scale-75', md: 'scale-90' } as const;

const DOT_DELAYS = ['-1.2s', '-1.05s', '-0.9s'] as const;

export function ButtonAppDots() {
  return (
    <span role="img" aria-label="Loading" className="flex shrink-0 gap-[1.75px] text-dc-text">
      {DOT_DELAYS.map((animationDelay) => <span key={animationDelay} className="size-[7px] animate-dc-typing rounded-full bg-current" style={{ animationDelay }} />)}
    </span>
  );
}

export interface ButtonProps extends ComponentProps<'button'> {
  /** The color, chosen by what the button does. */
  variant?: VariantProps<typeof buttonVariants>['variant'];
  /** Its height: 24, 32 or 40 pixels. */
  size?: keyof typeof ICON_SIZES;
  /** An emoji before the text, or the URL of a custom one. */
  emoji?: string;
  /** An icon beside the text. Without text, the button becomes a square. */
  icon?: IconName;
  /** The side of the text the icon is on. */
  iconPosition?: 'start' | 'end';
  /** The tooltip and accessible name of a button that is only an icon. */
  label?: string;
  /** Shows moving dots in place of the content. It cannot be clicked. */
  loading?: boolean;
  /** Fills the width, shared with other buttons beside it. An icon button keeps its size. */
  fullWidth?: boolean;
  /** Draws round ends, or a circle around an icon. */
  rounded?: boolean;
}

export function Button({ variant, size = 'md', emoji, icon, iconPosition = 'start', label, loading, fullWidth, rounded, className, children, onClick, onFocus, ...props }: ButtonProps) {
  // An empty text and a zero are still a text, as in Discord.
  const hasText = children != null && typeof children !== 'boolean';
  const isIconOnly = Boolean(icon) && !hasText;
  const iconElement = icon && <Icon name={icon} size={ICON_SIZES[size]} className="shrink-0" />;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) event.preventDefault();
    else onClick?.(event);
  }

  const button = (
    <button
      type="button"
      onFocus={(event) => {
        setFocusRing(event.currentTarget);
        onFocus?.(event);
      }}
      aria-label={label}
      aria-busy={loading}
      data-discord-text-button={hasText || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        isIconOnly && ['min-w-0 px-0', ICON_ONLY.shape[size], !variant && ICON_ONLY.look],
        fullWidth && hasText && ['w-full flex-1', FULL_WIDTH[size]],
        'in-data-discord-app-controls:duration-200 in-data-discord-app-controls:ease-[ease] in-data-discord-app-controls:disabled:pointer-events-auto in-data-discord-app-controls:disabled:cursor-not-allowed',
        rounded && 'rounded-full after:rounded-full before:rounded-full',
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      <span className={cn('relative flex min-w-0 items-center justify-center gap-1 transition-[opacity,translate] duration-200 ease-out', loading && 'opacity-0 not-in-data-discord-app-controls:-translate-y-full in-data-discord-app-controls:transition-none')}>
        {emoji && <Emoji value={emoji} className="shrink-0" />}
        {iconPosition === 'start' && iconElement}
        {hasText && <span className="truncate">{children}</span>}
        {iconPosition === 'end' && iconElement}
        {variant === 'link' && <Icon name="window-launch" size={16} className="ml-1 shrink-0" />}
      </span>
      {loading && (
        <>
          <Spinner type="pulsing-ellipsis" className={cn('absolute inset-0 text-current in-data-discord-app-controls:hidden', SPINNER_SCALES[size])} />
          <span className="absolute inset-0 hidden items-center justify-center in-data-discord-app-controls:flex"><ButtonAppDots /></span>
        </>
      )}
    </button>
  );
  return isIconOnly && label ? <Tooltip label={label}>{button}</Tooltip> : button;
}
