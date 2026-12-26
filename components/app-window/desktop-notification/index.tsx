import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import discordMacosImage from '#assets/discord-macos.png';

const APP_ICON = discordMacosImage;

export interface DesktopNotificationProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The system that draws the box. */
  platform?: 'macos' | 'windows';
  /** Who wrote it and where, such as "sam (#general, Chat)". One line, cut off when it is too long. */
  title: string;
  /** The round picture of the person. macOS puts a small Discord icon on its corner. Without one, macOS draws the Discord icon in its place. */
  avatar?: string;
  /** When it arrived, such as "5m ago". macOS leaves it out of a new notification and shows it in Notification Center. Not drawn on Windows. */
  time?: string;
  /** The text of the message, up to four lines. */
  children: ReactNode;
}

/** The computer draws this box, not Discord, so its look follows the system and not the theme of Discord. */
export function DesktopNotification({ platform = 'macos', ...props }: DesktopNotificationProps) {
  return platform === 'windows' ? <WindowsNotification {...props} /> : <MacNotification {...props} />;
}

type NotificationProps = Omit<DesktopNotificationProps, 'platform'>;

/** Sizes and colors are measured on macOS 27 in dark mode. */
function MacNotification({ title, avatar, time, className, children, ...props }: NotificationProps) {
  return (
    <div
      role="status"
      className={cn(
        'relative flex min-h-[58px] w-86 items-center rounded-[22px] bg-[#2c2c2ee6] bg-linear-to-b from-white/2 to-transparent py-3 pr-[15px] pl-3 font-[-apple-system,BlinkMacSystemFont,sans-serif] text-[13px]/[17px] tracking-normal text-[#dfdfdf] shadow-[0_0_0_0.5px_#00000080,0_8px_30px_#00000059] backdrop-blur-2xl backdrop-saturate-150',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_0.5px_0_#ffffff38,inset_0_1px_0.5px_#ffffff14,inset_0_5px_5px_-4px_#ffffff0f,inset_0_-0.5px_0_#ffffff2e,inset_0_-1px_0.5px_#ffffff0f,inset_0_-5px_5px_-4px_#ffffff0a]',
        className,
      )}
      {...props}
    >
      {avatar ? (
        <span className="relative mr-3 size-[34px] shrink-0">
          <img className="size-full rounded-full object-cover" src={avatar} alt="" />
          <img className="absolute -right-[5.5px] -bottom-[2.5px] size-[17px]" src={APP_ICON} alt="" />
        </span>
      ) : <img className="mr-[13px] ml-px size-8 shrink-0" src={APP_ICON} alt="" />}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1">
          <p className="min-w-0 flex-1 truncate font-bold tracking-[-0.18px]">{title}</p>
          {time && <span className="shrink-0 text-[11px] text-white/40">{time}</span>}
        </div>
        <p className="line-clamp-4 leading-4">{children}</p>
      </div>
    </div>
  );
}

/** Sizes are measured on Microsoft's pictures of Windows 11 in dark mode. */
function WindowsNotification({ title, avatar, time: _, className, children, ...props }: NotificationProps) {
  return (
    <div role="status" className={cn('w-91 rounded-[8px] border border-white/10 bg-[#212121f5] bg-clip-padding px-4 pb-4 font-["Segoe_UI_Variable_Text","Segoe_UI",Selawik,sans-serif] text-[14px]/[20px] tracking-normal text-white shadow-[0_0_0_1px_#00000066,0_8px_16px_#00000042] backdrop-blur-3xl', className)} {...props}>
      <div className="flex h-12 items-center text-[12px]/[16px]">
        <span className="mr-2 flex size-4 items-center justify-center rounded-[4px] bg-dc-brand-500"><Icon name="clyde" size={11} /></span>
        <span className="flex-1">Discord</span>
        <svg width="80" height="12" viewBox="0 0 80 12" aria-hidden className="-mr-3 opacity-80">
          <path fill="currentColor" d="M14.5 5.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm5 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm5 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
          <path stroke="currentColor" strokeLinecap="round" d="m55 1.5 9 9m0-9-9 9" />
        </svg>
      </div>
      <div className="flex gap-3">
        {avatar && <img className="size-12 shrink-0 rounded-full object-cover" src={avatar} alt="" />}
        <div className="min-w-0 flex-1 pt-px">
          <p className="truncate font-semibold">{title}</p>
          <p className="line-clamp-4 text-white/79">{children}</p>
        </div>
      </div>
    </div>
  );
}
