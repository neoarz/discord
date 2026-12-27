import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { serverInitials } from '#components/server-icon';

export interface ToastProps {
  /** Draws a green or a red box with an icon of its own. Without it, the box is gray. */
  variant?: 'success' | 'danger';
  /** An icon before the text. It is not drawn when there is a `variant` or a picture. */
  icon?: IconName;
  /** Any CSS color for `icon`. A variant uses its own color. */
  iconColor?: string;
  /** The URL of a round picture of a person, as after switching accounts. Not drawn with a `variant`. */
  avatar?: string;
  /** The server the toast is about. Not drawn with a `variant` or an `avatar`. */
  server?: {
    /** Its initials are drawn when there is no `iconUrl`. */
    readonly name: string;
    /** The URL of the picture of the server. */
    readonly iconUrl?: string;
  };
  /** The URL of any other picture. Not drawn with a `variant`, an `avatar` or a `server`. */
  image?: string;
  /** A character such as an emoji in place of a picture. Not drawn with a `variant` or any other picture. */
  emoji?: string;
  /** The text. It is cut off after two lines. */
  children: ReactNode;
  /** Classes for the box. */
  className?: string;
}

const VARIANTS = {
  success: { icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-toast-success-border bg-dc-toast-success-background' },
  danger: { icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-toast-critical-border bg-dc-toast-critical-background' },
} as const satisfies Record<string, { icon: IconName; iconClass: string; boxClass: string }>;

export function Toast({ variant, icon, iconColor, avatar, server, image, emoji, children, className }: ToastProps) {
  const look = variant && VARIANTS[variant];
  const picture = !look && toastPicture({ avatar, server, image, emoji });
  const shownIcon = look?.icon ?? icon;
  return (
    <div role={variant === 'danger' ? 'alert' : 'status'} className={cn('relative inline-flex w-fit max-w-[280px] rounded-[12px] p-3 font-dc shadow-dc-high', look ? 'bg-dc-background-base-low' : 'bg-dc-background-surface-highest', className)}>
      <span className={cn('absolute inset-0 rounded-[12px] border border-dc-border-normal', look?.boxClass)} />
      <span className="z-1 inline-flex items-center justify-center gap-2">
        {picture || (shownIcon && <Icon name={shownIcon} size={18} style={look ? undefined : { color: iconColor }} className={cn('shrink-0 text-dc-icon', look?.iconClass)} />)}
        {children !== '' && <span className="line-clamp-2 text-[16px]/[20px] text-dc-text-strong">{children}</span>}
      </span>
    </div>
  );
}

function toastPicture({ avatar, server, image, emoji }: Pick<ToastProps, 'avatar' | 'server' | 'image' | 'emoji'>): ReactNode {
  if (avatar) return <img className="size-6 shrink-0 rounded-full object-cover" src={avatar} alt="" />;
  if (server?.iconUrl) return <img className="size-6 shrink-0 rounded-[8px] object-cover" src={server.iconUrl} alt="" />;
  if (server) {
    const initials = serverInitials(server.name);
    return (
      <span aria-hidden className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-dc-background-base-lower text-dc-text">
        <span className="min-w-0 truncate leading-[1.2]" style={{ fontSize: initialsFontSize(initials.length) }}>{initials}</span>
      </span>
    );
  }
  if (image) return <img className="size-6 shrink-0 object-contain" src={image} alt="" />;
  return emoji && <span className="flex size-6 shrink-0 items-center justify-center overflow-hidden"><span className="min-w-0 truncate text-[20px]/[24px] text-dc-text">{emoji}</span></span>;
}

function initialsFontSize(length: number): number {
  if (length <= 1) return 12;
  if (length <= 4) return 10;
  return length === 5 ? 7 : 5;
}
