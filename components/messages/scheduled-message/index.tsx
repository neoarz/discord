import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { Spinner } from '#components/spinner';
import { Tooltip } from '#components/tooltip';

const ACTIONS = [
  { name: 'send', icon: 'send-message', label: 'Send now' },
  { name: 'edit', icon: 'pencil', label: 'Edit message' },
  { name: 'reschedule', icon: 'clock', label: 'Edit schedule time' },
  { name: 'cancel', icon: 'circle-x', label: 'Cancel scheduled message' },
] as const satisfies readonly { name: string; icon: IconName; label: string }[];

export type ScheduledMessageAction = (typeof ACTIONS)[number]['name'];

export interface ScheduledMessageProps {
  /** The channel, person or group it will be sent to. */
  name: string;
  /** An icon before the name, such as `text` for a channel. Leave it out for a person or group. */
  icon?: IconName;
  /** The line under the name: the server, `Game Night › Voice` with a category, or `3 Members` for a group. */
  subtext?: string;
  /** The picture of the server, person or group. A server without one shows its initials. */
  iconUrl?: string;
  /** `channel` draws a square server picture. `direct-message` draws a round one, for a person or a group. */
  type?: 'channel' | 'direct-message';
  /** When it will be sent, such as `December 26, 2026 at 8:00 PM`. It follows the words `Message scheduled for`. */
  time: string;
  /** Why it could not be sent. It replaces the line with the time and turns the icon red. */
  error?: string;
  /** The number of attachments, in a line below the message. With 0 there is no line. */
  attachmentCount?: number;
  /** Shows a spinner in place of the message and disables the buttons, while it is being sent or canceled. */
  loading?: boolean;
  /** Called by the buttons with `send`, `edit`, `reschedule` or `cancel`. */
  onAction?: (action: ScheduledMessageAction) => void;
  /** Called by the picture, the name and the line under it, to go to the scheduled channel. */
  onNavigate?: (to: 'channel') => void;
  /** The Message that will be sent. */
  children: ReactNode;
  /** Classes for the card. */
  className?: string;
}

export function ScheduledMessage({ name, icon, subtext, iconUrl, type = 'channel', time, error, attachmentCount = 0, loading, onAction, onNavigate, children, className }: ScheduledMessageProps) {
  const serverName = subtext?.split(' › ')[0] ?? name;
  const picture = (
    <button type="button" tabIndex={-1} aria-hidden className="shrink-0 cursor-pointer" onClick={() => onNavigate?.('channel')}>
      {type === 'direct-message' ? <img className="size-8 rounded-full object-cover" src={iconUrl} alt="" /> : <ServerIcon name={serverName} src={iconUrl} size={32} className="rounded-[8px]" />}
    </button>
  );
  return (
    <article className={cn('mb-4 w-full overflow-clip rounded-[12px] border border-dc-border-subtle bg-dc-background-surface-higher font-dc text-dc-text', className)}>
      <div className="sticky -top-4 z-10">
        <div className="flex items-center justify-center gap-1 border-b border-dc-border-subtle bg-dc-background-base-low p-3 text-[14px]/[18px] font-medium text-dc-text-subtle">
          <Icon name={error ? 'circle-error' : 'clock'} size={16} className={cn('shrink-0 text-dc-text-muted', error && 'text-dc-text-feedback-critical')} />
          {error ?? `Message scheduled for ${time}`}
        </div>
        <header className="flex items-center gap-2 border-b border-dc-border-subtle bg-dc-background-surface-higher p-3">
          {type === 'direct-message' ? picture : <Tooltip label={serverName}>{picture}</Tooltip>}
          <Icon name="chevron-small-right" size={12} className="shrink-0 text-dc-interactive-icon" />
          <div className="flex min-w-0 grow flex-col justify-center overflow-hidden">
            <button type="button" className="dc-focus-ring group/name flex w-full min-w-0 cursor-pointer items-center rounded-[4px] text-left text-[16px]/[20px] font-semibold" onClick={() => onNavigate?.('channel')}>
              {icon && <Icon name={icon} size={12} className="mr-1 shrink-0 text-dc-interactive-icon" />}
              <span className="min-w-0 truncate group-hover/name:underline">{name}</span>
            </button>
            {subtext && (type === 'direct-message' ? <span className="truncate text-[12px]/[16px]">{subtext}</span> : <button type="button" className="dc-focus-ring max-w-full cursor-pointer self-start truncate rounded-[4px] text-[12px]/[16px] hover:underline" onClick={() => onNavigate?.('channel')}>{subtext}</button>)}
          </div>
          <div className="flex shrink-0 gap-2">
            {ACTIONS.map(({ name: action, icon: actionIcon, label }) => <Button key={action} variant="secondary" size="sm" icon={actionIcon} label={label} disabled={loading} onClick={() => onAction?.(action)} />)}
          </div>
        </header>
      </div>
      {loading ? (
        <div className="m-12 flex justify-center"><Spinner /></div>
      ) : (
        <>
          <div className={cn('my-3 overflow-hidden *:mt-0!', attachmentCount > 0 && 'mb-0.5')}>{children}</div>
          {attachmentCount > 0 && (
            <div className="mr-4 mb-3 flex items-center gap-1 pl-[72px] [div:has(>[data-discord-compact])+&]:pl-20 text-[14px]/[18px] text-dc-text-subtle">
              <Icon name="attachment" size={16} className="shrink-0 text-dc-text-muted" />
              {attachmentCount} {attachmentCount === 1 ? 'attachment' : 'attachments'}
            </div>
          )}
        </>
      )}
    </article>
  );
}

export function ScheduledMessageUnavailable({ onCancel, className }: {
  /** Called by the button that cancels the message. */
  onCancel?: () => void;
  /** Classes for the card. */
  className?: string;
}) {
  return (
    <article className={cn('mb-4 flex w-full justify-between rounded-[12px] border border-dc-border-subtle bg-dc-background-surface-higher p-3 font-dc text-dc-text', className)}>
      <div className="flex items-center gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-[8px] bg-dc-background-base-lowest"><Icon name="circle-error" size={12} className="text-dc-interactive-text-active" /></span>
        <h3 className="text-[16px]/[20px] font-semibold">Scheduled message&apos;s channel not found.</h3>
      </div>
      <Button variant="secondary" size="sm" icon="circle-x" label="Cancel scheduled message" onClick={onCancel} />
    </article>
  );
}
