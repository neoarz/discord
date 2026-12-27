import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

const VARIANTS = {
  success: 'bg-dc-notice-background-positive text-dc-notice-text-positive',
  neutral: 'bg-dc-background-surface-high text-dc-text-strong',
  info: 'bg-dc-notice-background-info text-dc-notice-text-info',
  warning: 'bg-dc-notice-background-warning text-dc-notice-text-warning [&>button]:border-dc-status-warning-text',
  danger: 'bg-dc-notice-background-critical text-dc-notice-text-critical',
  brand: 'bg-dc-brand-500 text-white',
  'streamer-mode': 'bg-dc-platform-twitch text-white',
  spotify: 'flex items-center justify-center bg-dc-platform-spotify text-white [&>button]:top-0 [&>button]:ml-5 [&>svg]:top-0 [&>svg]:-mt-1 [&>svg]:mr-2.5 [&>svg]:size-7',
  'nitro-basic': 'bg-linear-to-l/srgb from-dc-premium-tier-0-purple to-dc-premium-tier-0-blue text-white',
  'nitro-classic': 'bg-linear-to-l/srgb from-dc-premium-tier-1-blue-for-gradients to-dc-premium-tier-1-dark-blue-for-gradients text-white',
  nitro: 'bg-linear-to-r/srgb via-[50.24%] from-dc-premium-tier-2-purple-for-gradients via-dc-premium-tier-2-purple-for-gradients-2 to-dc-premium-tier-2-pink-for-gradients text-white',
} as const;

export interface NoticeProps extends ComponentProps<'div'> {
  /** The color, chosen by what the notice is about. */
  variant?: keyof typeof VARIANTS;
  /** An icon before the text. */
  icon?: IconName;
  /** NoticeButtons, after the text. */
  actions?: ReactNode;
  /** Called by the close button, shown only when this is set. */
  onClose?: () => void;
}

/** A thin bar across the top of the window. Discord now uses it for offers, and a GlobalBanner for warnings. */
export function Notice({ variant = 'success', icon, actions, onClose, className, children, ...props }: NoticeProps) {
  return (
    <div className={cn('relative rounded-tl-[8px] border-t border-l border-dc-app-frame-border pr-7 pl-1 text-center font-dc text-[14px]/[36px] font-medium [&_strong]:font-semibold', VARIANTS[variant], className)} {...props}>
      {onClose && (
        <button type="button" aria-label="Dismiss" className="dc-focus-ring absolute top-0 right-0 flex size-9 cursor-pointer items-center" onClick={onClose}>
          <Icon name="x-small" size={18} />
        </button>
      )}
      {icon && <Icon name={icon} size={24} className="relative top-1.5 mr-2 inline-block align-baseline" />}
      {children}
      {actions}
    </div>
  );
}

export interface NoticeButtonProps extends ComponentProps<'button'> {
  /** Draws underlined text without a border, for the less important of two. */
  variant?: 'link';
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

export function NoticeButton({ variant, hovered, className, ...props }: NoticeButtonProps) {
  return (
    <button
      type="button"
      data-discord-hovered={hovered || undefined}
      className={cn(
        'dc-focus-ring relative top-1.5 ml-2.5 inline-block h-6 cursor-pointer rounded-[3px] border border-current px-2.5 align-top text-[14px]/[22px] font-medium transition-colors duration-200 dc-hover:bg-dc-background-mod-subtle',
        variant === 'link' && 'border-0 underline',
        className,
      )}
      {...props}
    />
  );
}
