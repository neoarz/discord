import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';

export interface ChatBoxNoticeProps {
  /** A red icon at the start. */
  icon?: IconName;
  /** The URL of a picture in place of the icon, 80 by 40 pixels. */
  image?: string;
  /** The width and height of the icon in pixels. */
  iconSize?: 24 | 32;
  /** The bold line that says what is wrong. */
  title: string;
  /** A smaller line below the title that says what to do. */
  description?: ReactNode;
  /** Buttons or text at the end. */
  children?: ReactNode;
  /** Classes for the outside. */
  className?: string;
}

export function ChatBoxNotice({ icon, image, iconSize = 32, title, description, children, className }: ChatBoxNoticeProps) {
  return (
    <div className={cn('mx-4 mb-4 flex justify-between overflow-hidden rounded-[4px] bg-dc-background-base-lowest p-3', className)}>
      <div className="flex min-w-[100px] items-center">
        {image && <img className="h-10 w-20 shrink-0" src={image} alt="" />}
        {icon && <Icon name={icon} size={iconSize} className={cn('shrink-0 text-dc-icon-feedback-critical', iconSize === 24 ? 'mr-4' : 'mr-2')} />}
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className={cn('text-[16px] font-semibold text-dc-text-strong', image ? 'leading-4' : 'leading-5')}>{title}</h2>
          {description && <p className="text-[14px]/[14px]">{description}</p>}
        </div>
      </div>
      {children && <div className="ml-2 flex shrink-0 items-center justify-end gap-2 text-right text-[14px]/[18px]">{children}</div>}
    </div>
  );
}

export interface ChatBoxTimeoutNoticeProps {
  /** The time left as you want it written, such as `00h 09m 12s`. It does not count down. */
  remaining: string;
  /** Called by the link at the end of the text. */
  onLearnMore?: () => void;
}

export function ChatBoxTimeoutNotice({ remaining, onLearnMore }: ChatBoxTimeoutNoticeProps) {
  return (
    <ChatBoxNotice
      icon="clock-warning"
      iconSize={24}
      title="Timed Out"
      description={<>You can not chat, reply, react, or join voice channels during timeout. <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onLearnMore}>Learn more</button></>}
    >
      <span className="font-semibold">{remaining}</span>
    </ChatBoxNotice>
  );
}

export interface ChatBoxTimeoutCardProps {
  /** The name of the server that stopped you. */
  server: string;
  /** Classes for the outside. Discord puts the card above the box, 16 from the left and 84 from the bottom. */
  className?: string;
  /** Called by the Okay button. The card stays until you remove it. */
  onClose?: () => void;
}

export function ChatBoxTimeoutCard({ server, className, onClose }: ChatBoxTimeoutCardProps) {
  return (
    <div className={cn('flex w-fit max-w-[408px] items-start gap-4 rounded-[8px] bg-dc-background-surface-high p-4 shadow-[0_8px_16px_rgb(0_0_0/24%),0_0_0_1px_rgb(0_0_0/16%)] dc-light:shadow-[0_8px_16px_rgb(0_0_0/16%),0_0_0_1px_rgb(0_0_0/8%)]', className)}>
      <span className="rounded-[8px] bg-dc-background-base-low p-2 text-dc-icon-feedback-critical"><Icon name="clock-warning" size={20} /></span>
      <div>
        <h2 className="mb-1 text-[16px]/[20px] font-semibold text-dc-text-strong">Timed Out</h2>
        <p className="text-[14px]/[18px]">You received a timeout in {server}.</p>
        <Button variant="primary" className="mt-4" onClick={onClose}>Okay</Button>
      </div>
    </div>
  );
}

export interface ChatBoxRequestNoticeProps {
  /** The button that shows moving dots. Both are disabled meanwhile. */
  loading?: 'accept' | 'decline';
  /** Called by the Accept DM button. */
  onAccept?: () => void;
  /** Called by the Decline button. */
  onDecline?: () => void;
}

export function ChatBoxRequestNotice({ loading, onAccept, onDecline }: ChatBoxRequestNoticeProps) {
  return (
    <div className="mx-4 mb-6 flex items-center gap-4 rounded-[8px] border border-dc-input-border bg-dc-input-background p-3">
      <p className="min-w-0 flex-1 text-[16px]/[20px] font-medium text-dc-text-muted">Accept the request to send a message, view attachments, and use links.</p>
      <div className="flex shrink-0 gap-2">
        <Button variant="secondary" size="sm" disabled={Boolean(loading)} loading={loading === 'decline'} onClick={onDecline}>Decline</Button>
        <Button variant="primary" size="sm" disabled={Boolean(loading)} loading={loading === 'accept'} onClick={onAccept}>Accept DM</Button>
      </div>
    </div>
  );
}

export function ChatBoxPlaceholder() {
  return (
    <div className="mb-6 flex h-11 gap-2 px-4 *:rounded-[8px] *:bg-dc-background-mod-muted">
      <span className="flex-1" />
      <span className="w-11" />
    </div>
  );
}
